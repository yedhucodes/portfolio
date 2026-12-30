import { useEffect, useMemo, useRef, type RefObject } from "react";
import { stackFaces } from "./stackIcons";
import { createInteraction } from "./cube";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges, Sparkles } from "@react-three/drei";
import {
  DirectionalLight,
  Group,
  Color,
  Float32BufferAttribute,
  MeshPhongMaterial,
  SRGBColorSpace,
  CanvasTexture,
  MathUtils,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

type Props = {
  controls: RefObject<HTMLDivElement | null>;
  reduce: boolean;
  visible: boolean;
  onReady: (ready: boolean) => void;
};

function createTile() {
  const geometry = new RoundedBoxGeometry(0.96, 0.96, 0.96, 3, 0.085);
  const normals = geometry.attributes.normal;
  const colors = [];
  for (let i = 0; i < normals.count; i++) {
    const top = normals.getY(i);
    const side = normals.getX(i);
    const color = new Color(
      top > 0.92 ? "#b69aff" : Math.abs(side) > 0.92 ? "#ffffff" : "#8d54ff",
    );
    const flatness = Math.max(
      Math.abs(top),
      Math.abs(side),
      Math.abs(normals.getZ(i)),
    );
    if (flatness < 0.88) color.multiplyScalar(0.23);
    colors.push(color.r, color.g, color.b);
  }
  geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  return geometry;
}

const icons = [
  ...stackFaces.front,
  ...stackFaces.side,
  ...stackFaces.top,
  null,
];
const sideStart = stackFaces.front.length;
const topStart = sideStart + stackFaces.side.length;
const columns = 6;
const rows = Math.ceil(icons.length / columns);
const cellSize = 176;
const blank = stackFaces.front.indexOf(null);
const blankSide = icons.length - 1;

// One texture and material for the entire cube. Inset the UVs to prevent
// neighboring icons from bleeding into the bevels at small screen sizes.
function createStackAtlas() {
  const canvas = document.createElement("canvas");
  canvas.width = columns * cellSize;
  canvas.height = rows * cellSize;
  const context = canvas.getContext("2d")!;
  icons.forEach((icon, index) => {
    const x = index % columns;
    const y = Math.floor(index / columns);
    const side =
      index === blankSide || (index >= sideStart && index < topStart);
    context.fillStyle = side ? "#6630d9" : "#fff";
    context.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
    if (!icon) return;
    const size = cellSize * 0.55;
    context.save();
    context.translate((x + 0.5) * cellSize, (y + 0.5) * cellSize);
    context.scale(size / 24, size / 24);
    context.translate(-12, -12);
    context.fillStyle = side ? "#f3edff" : "#1a1128";
    context.fill(new Path2D(icon.path));
    context.restore();
  });
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function tileGeometry(
  base: RoundedBoxGeometry,
  [x, y, z]: readonly [number, number, number],
) {
  // RoundedBoxGeometry orders faces +X, -X, +Y, -Y, +Z, -Z.
  const cells = [
    x === 1 ? sideStart + (1 - y) * 3 + 1 - z : blankSide,
    x === -1 ? sideStart + (1 - y) * 3 + 1 + z : blankSide,
    y === 1 ? topStart + (1 + z) * 3 + 1 + x : blank,
    y === -1 ? topStart + (1 - z) * 3 + 1 + x : blank,
    z === 1 ? (1 - y) * 3 + 1 + x : blank,
    z === -1 ? (1 - y) * 3 + 1 - x : blank,
  ];
  const geometry = base.clone();
  const uv = geometry.attributes.uv;
  const faceSize = uv.count / 6;
  cells.forEach((cell, face) => {
    const col = cell % columns;
    const row = Math.floor(cell / columns);
    for (let i = face * faceSize; i < (face + 1) * faceSize; i++) {
      uv.setXY(
        i,
        (col + 0.02 + uv.getX(i) * 0.96) / columns,
        (rows - 1 - row + 0.02 + uv.getY(i) * 0.96) / rows,
      );
    }
  });
  return geometry;
}

function codeTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const pen = canvas.getContext("2d")!;
  pen.fillStyle = "#15121e";
  pen.fillRect(0, 0, 256, 256);
  pen.strokeStyle = "#bcff39";
  pen.lineWidth = 19;
  pen.lineJoin = "round";
  pen.lineCap = "round";
  pen.stroke(
    new Path2D(
      "M75 88 L31 128 L75 168 M151 53 L105 203 M181 88 L225 128 L181 168",
    ),
  );
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

const tiles = Array.from(
  { length: 27 },
  (_, i) =>
    [(i % 3) - 1, (Math.floor(i / 3) % 3) - 1, Math.floor(i / 9) - 1] as const,
);
const fragments = [
  [-2.46, 1.51, 0.36],
  [2.45, 1.22, 0.26],
  [2.1, -1.72, 0.42],
  [-2.48, -1.06, 0.19],
];

function Puzzle({ controls, reduce, onReady }: Omit<Props, "visible">) {
  const keyLight = useRef<DirectionalLight>(null!);
  const root = useRef<Group>(null!);
  const intro = useRef<Element | null>(null);
  const assemblyTime = useRef(0);
  const cube = useRef<Group>(null!);
  const { viewport, gl, camera, invalidate } = useThree();
  const interaction = useRef<ReturnType<typeof createInteraction> | null>(null);
  useEffect(() => {
    intro.current = document.querySelector(".splash");
    const input = createInteraction(
      cube.current,
      controls.current!,
      camera,
      gl.domElement,
      invalidate,
      reduce,
      tiles,
    );
    interaction.current = input;
    return () => input.dispose();
  }, [camera, controls, gl, invalidate, reduce]);
  const { geometries, material, logo, atlas } = useMemo(() => {
    const base = createTile();
    const geometries = tiles.map((tile) => tileGeometry(base, tile));
    base.dispose();
    const atlas = createStackAtlas();
    const material = new MeshPhongMaterial({
      vertexColors: true,
      map: atlas,
      shininess: 38,
      specular: "#776499",
    });
    return { geometries, material, logo: codeTexture(), atlas };
  }, []);
  const mouse = useRef({ x: 0, y: 0, scroll: 0 });

  useEffect(() => {
    const canvas = gl.domElement;
    function move(event: PointerEvent) {
      mouse.current.x = event.clientX / innerWidth - 0.5;
      mouse.current.y = event.clientY / innerHeight - 0.5;
    }
    function scroll() {
      mouse.current.scroll = Math.min(1, scrollY / innerHeight);
    }
    function lost() {
      onReady(false);
    }
    function ready() {
      onReady(true);
    }
    scroll();
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", ready);
    const frame = requestAnimationFrame(ready);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", ready);
      geometries.forEach((geometry) => geometry.dispose());
      atlas.dispose();
      material.dispose();
      logo.dispose();
    };
  }, [atlas, geometries, gl, logo, material, onReady]);

  useFrame(({ clock }, delta) => {
    const input = interaction.current;
    if (!input) return;
    const t = reduce ? 0 : clock.elapsedTime;
    const { x, y, scroll } = reduce ? { x: 0, y: 0, scroll: 0 } : mouse.current;
    const { pitch, yaw } = input.view;
    const rotation = cube.current.rotation;
    if (!input.busy || reduce || input.orbiting) {
      rotation.x = MathUtils.damp(
        rotation.x,
        0.49 + pitch + y * 0.34 + scroll * 0.7,
        5,
        reduce || input.orbiting ? 10 : delta,
      );
      rotation.y = MathUtils.damp(
        rotation.y,
        -0.62 + yaw + x * 0.48 + Math.sin(t * 0.55) * 0.1 + scroll,
        5,
        reduce || input.orbiting ? 10 : delta,
      );
      root.current.position.y = Math.sin(t * 1.25) * 0.085;
      root.current.rotation.z = -0.12 + Math.sin(t * 0.7) * 0.035;
    }
    keyLight.current.position.set(-3 + x * 5, 6 - y * 4, 4);
    if (!reduce && !intro.current?.isConnected) {
      assemblyTime.current += Math.min(delta, 0.05);
    }
    const entrance = reduce ? 0 : Math.max(0, 1 - assemblyTime.current / 1.15) ** 3;
    cube.current.scale.setScalar(1 - entrance * 0.4);
    const gap =
      1.045 + entrance * 1.3 + (1 - Math.cos(t * 0.95)) * 0.058 + scroll * 0.3;
    input.update(delta, gap);
    root.current.children.slice(1).forEach((item, i) => {
      item.rotation.y = t * 0.52 + i;
      item.position.y = fragments[i][1] + Math.sin(t + i) * 0.14;
    });
  });

  return (
    <group scale={viewport.width / 6.32}>
      <directionalLight ref={keyLight} position={[-3, 6, 4]} intensity={2.1} />
      <group ref={root}>
        <group ref={cube} rotation={[0.49, -0.62, 0]}>
          {tiles.map(([x, y, z], i) => (
            <mesh key={i} geometry={geometries[i]} material={material}>
              {x === 0 && y === 0 && Math.abs(z) === 1 && (
                <mesh
                  position={[0, 0, z * 0.482]}
                  rotation={[0, z === 1 ? 0 : Math.PI, 0]}
                >
                  <planeGeometry args={[0.85, 0.85]} />
                  <meshBasicMaterial map={logo} />
                </mesh>
              )}
            </mesh>
          ))}
        </group>
        {fragments.map(([x, y, size], i) => (
          <mesh key={i} rotation={[0.5, i, 0.35]} position={[x, y, 0]}>
            <boxGeometry args={[size, size, size]} />
            <meshPhongMaterial color={i % 2 ? "#aa72ff" : "#abfa30"} />
            <Edges color="#150e23" linewidth={2} />
          </mesh>
        ))}
      </group>
      <Sparkles
        count={viewport.width < 6 ? 16 : 38}
        size={2.6}
        scale={[6, 5, 3]}
        speed={reduce ? 0 : 0.4}
        color="#c5a5ff"
      />
    </group>
  );
}

export default function Scene({ visible, ...props }: Props) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 10], zoom: 80 }}
      dpr={matchMedia("(max-width: 900px)").matches ? 1 : [1, 1.5]}
      frameloop={!visible ? "never" : props.reduce ? "demand" : "always"}
      gl={{ alpha: true, antialias: true }}
      fallback={null}
    >
      <ambientLight intensity={0.95} />

      <directionalLight position={[4, 1, -3]} intensity={3} color="#85aaff" />
      <Puzzle {...props} />
    </Canvas>
  );
}
