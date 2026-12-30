import {
  Box3,
  Group,
  Matrix4,
  Quaternion,
  Ray,
  Raycaster,
  Vector2,
  Vector3,
  type Camera,
} from "three";

type Axis = "x" | "y" | "z";
type Turn = { axis: Axis; layer: number; direction: number };
type Drag = {
  pointer: number;
  x: number;
  y: number;
  yaw: number;
  pitch: number;
  hit: ReturnType<typeof pick>;
};

const axes = ["x", "y", "z"] as const;
const faceTurns: Record<string, [Axis, number]> = {
  f: ["z", 1],
  b: ["z", -1],
  r: ["x", 1],
  l: ["x", -1],
  u: ["y", 1],
  d: ["y", -1],
};

function dominant(vector: Vector3): Axis {
  return axes.reduce((best, axis) =>
    Math.abs(vector[axis]) > Math.abs(vector[best]) ? axis : best,
  );
}

// Transform the actual camera ray into the moving hero cube's local space.
function pick(
  camera: Camera,
  cube: Group,
  canvas: HTMLCanvasElement,
  event: PointerEvent,
  gap: number,
) {
  const rect = canvas.getBoundingClientRect();
  const inverse = new Matrix4().copy(cube.matrixWorld).invert();
  const rayFromScreen = (x: number, y: number): Ray => {
    const raycaster = new Raycaster();
    raycaster.setFromCamera(
      new Vector2(
        ((x - rect.left) * 2) / rect.width - 1,
        1 - ((y - rect.top) * 2) / rect.height,
      ),
      camera,
    );
    return raycaster.ray.applyMatrix4(inverse);
  };
  const extent = new Vector3().setScalar(gap + 0.48);
  const ray = rayFromScreen(event.clientX, event.clientY);
  const point = ray.intersectBox(
    new Box3(extent.clone().negate(), extent),
    new Vector3(),
  );
  if (!point) return null;
  const face = dominant(point);
  const side = Math.sign(point[face]);

  return (x: number, y: number, tap: boolean): Turn => {
    if (tap)
      return {
        axis: face,
        layer: side,
        direction: event.shiftKey ? side : -side,
      };

    // Stay on the original face plane as the pointer crosses another face.
    const next = rayFromScreen(x, y);
    const distance = (point[face] - next.origin[face]) / next.direction[face];
    const swipe = next.at(distance, new Vector3()).sub(point);
    const normal = new Vector3();
    normal[face] = side;
    const axis = dominant(normal.cross(swipe));
    return {
      axis,
      layer: Math.round(point[axis] / gap),
      direction: Math.sign(normal[axis]),
    };
  };
}

export function createInteraction(
  cube: Group,
  input: HTMLDivElement,
  camera: Camera,
  canvas: HTMLCanvasElement,
  invalidate: () => void,
  reduce: boolean,
  tiles: readonly (readonly [number, number, number])[],
) {
  const view = { yaw: 0, pitch: 0 };
  const pieces = cube.children.map((mesh, index) => ({
    mesh,
    slot: new Vector3(...tiles[index]),
    orientation: new Quaternion(),
  }));
  let gap = 1.045;
  let drag: Drag | null = null;
  let turn: Turn | null = null;
  let progress = 0;
  const rotation = new Quaternion();
  const unit = new Vector3();

  function twist(move: Turn) {
    if (turn) return;
    progress = 0;
    turn = move;
    invalidate();
  }

  function down(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0 || turn) return;
    input.setPointerCapture(event.pointerId);
    drag = {
      pointer: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      ...view,
      hit: pick(camera, cube, canvas, event, gap),
    };
  }

  function move(event: PointerEvent) {
    if (!drag || event.pointerId !== drag.pointer) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (drag.hit) {
      if (Math.hypot(dx, dy) < 12) return;
      if (!event.shiftKey) {
        twist(drag.hit(event.clientX, event.clientY, false));
        drag = null;
        return;
      }
      drag.hit = null;
    }
    const speed = Math.PI / input.clientWidth;
    view.pitch = drag.pitch + dy * speed;
    view.yaw = drag.yaw + dx * speed;
    invalidate();
  }

  function release(event: PointerEvent) {
    if (drag?.pointer !== event.pointerId) return;
    if (drag.hit && event.type === "pointerup") {
      const tap =
        Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 12;
      twist(drag.hit(event.clientX, event.clientY, tap));
    }
    drag = null;
  }

  function key(event: KeyboardEvent) {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    const shortcut = faceTurns[event.key.toLowerCase()];
    if (shortcut) {
      const [axis, layer] = shortcut;
      if (!event.repeat)
        twist({ axis, layer, direction: event.shiftKey ? layer : -layer });
    } else if (event.key === "Home") {
      turn = null;
      pieces.forEach(({ slot, orientation }, i) => {
        slot.set(...tiles[i]);
        orientation.identity();
      });
      view.pitch = view.yaw = 0;
    } else if (event.key === "ArrowLeft") view.yaw -= Math.PI / 2;
    else if (event.key === "ArrowRight") view.yaw += Math.PI / 2;
    else if (event.key === "ArrowUp") view.pitch -= Math.PI / 2;
    else if (event.key === "ArrowDown") view.pitch += Math.PI / 2;
    else return;
    event.preventDefault();
    invalidate();
  }

  input.addEventListener("pointerdown", down);
  input.addEventListener("pointermove", move);
  input.addEventListener("pointerup", release);
  input.addEventListener("lostpointercapture", release);
  input.addEventListener("keydown", key);

  return {
    view,
    get orbiting() {
      return drag !== null && !drag.hit;
    },
    get busy() {
      return Boolean(drag || turn);
    },
    update(delta: number, spacing: number) {
      gap = spacing;
      if (turn) {
        progress = reduce ? 1 : Math.min(1, progress + delta / 0.32);
        const { axis, direction } = turn;
        unit.set(0, 0, 0);
        unit[axis] = 1;
        rotation.setFromAxisAngle(
          unit,
          (direction * (1 - (1 - progress) ** 3) * Math.PI) / 2,
        );
      }
      // Use integer slots between turns. The same nine pieces travel together,
      // including the logo, regardless of how the cube is oriented on screen.
      for (const { mesh, slot, orientation } of pieces) {
        mesh.position.copy(slot);
        mesh.quaternion.copy(orientation);
        if (turn && slot[turn.axis] === turn.layer) {
          mesh.position.applyQuaternion(rotation);
          mesh.quaternion.premultiply(rotation);
          if (progress === 1) {
            slot.copy(mesh.position).round();
            orientation.copy(mesh.quaternion).normalize();
          }
        }
        mesh.position.multiplyScalar(gap);
      }
      if (progress === 1) turn = null;
    },
    dispose() {
      input.removeEventListener("pointerdown", down);
      input.removeEventListener("pointermove", move);
      input.removeEventListener("pointerup", release);
      input.removeEventListener("lostpointercapture", release);
      input.removeEventListener("keydown", key);
    },
  };
}
