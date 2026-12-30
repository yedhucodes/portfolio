"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useMotionPreference } from "./SmoothScrolling";

// Trace the silhouette in the original rooftop photo's 1024 × 983 coordinates.
// The hand-drawn edge keeps the scenery out of the particle field.
const outline = `M 282 984 L 285 924 Q 270 896 264 836 L 219 840
  Q 238 770 242 658 Q 245 600 266 553 Q 280 493 326 475 L 423 443
  L 424 428 L 419 422 L 418 405 L 413 383 Q 412 372 419 357
  L 424 347 L 424 342 L 421 347 L 415 331 L 407 320 Q 407 313 413 296
  L 421 266 L 433 247 Q 411 241 392 226 L 403 216
  Q 382 177 427 170 Q 445 151 470 156 Q 502 124 529 168
  Q 550 143 579 168 Q 607 157 642 193 Q 652 206 650 236
  Q 670 249 666 273 L 662 304 L 648 334 Q 641 364 626 395
  L 614 407 L 600 414 L 594 441 Q 612 440 627 454
  Q 710 487 745 524 L 778 573 Q 801 614 804 740
  Q 820 786 825 852 L 791 858 Q 788 936 768 957
  Q 759 977 715 963 L 710 983 Z`;

const ink = Array.from({ length: 64 }, (_, i) => {
  const tone = Math.round((i / 63) * 239);
  return `rgb(${tone + 10} ${tone + 8} ${tone + 15})`;
});

function samplePhoto(image: HTMLImageElement, count: number) {
  const source = document.createElement("canvas");
  source.width = source.height = count;
  const ctx = source.getContext("2d")!;
  // One sample per particle, with a little space above the sunglasses.
  const scale = count / 904;
  ctx.setTransform(scale, 0, 0, scale, -60 * scale, -80 * scale);
  ctx.clip(new Path2D(outline));
  ctx.drawImage(image, 0, 0);
  const { data } = ctx.getImageData(0, 0, count, count);
  const tones = ink.map(
    () =>
      [] as {
        x: number;
        y: number;
        dx: number;
        dy: number;
        seed: number;
        color: string;
        offsetX: number;
        offsetY: number;
      }[],
  );
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) continue;
    const x = (i / 4) % count;
    const y = Math.floor(i / 4 / count);
    const gray = 0.3 * data[i] + 0.59 * data[i + 1] + 0.11 * data[i + 2];
    const shade = Math.min(63, Math.max(0, Math.round((gray - 23) * 0.29)));
    const seed = Math.random();
    // A few fragments of the print float free along the trailing edge.
    const edge = Math.max(0, x / count - 0.69) * Math.max(0, y / count - 0.32);
    const loose = edge * 9 > seed ? Math.random() * 0.22 : 0;
    const angle = Math.random() * Math.PI * 2;
    const distance = count * (0.13 + Math.random() * 0.7);
    tones[shade].push({
      x: x + loose * count,
      y: y - loose * count * Math.random(),
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance,
      seed,
      color: ink[shade],
      offsetX: 0,
      offsetY: 0,
    });
  }
  return tones.flat();
}

export default function ParticlePortrait() {
  const figure = useRef<HTMLElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useMotionPreference();

  useEffect(() => {
    const frame = figure.current!;
    const image = photo.current!;
    const surface = canvas.current!;
    const pen = surface.getContext("2d");
    if (!pen) return;

    const count = matchMedia("(max-width: 760px)").matches ? 280 : 410;
    const radius = count * 0.16;
    surface.width = surface.height = count * 3;
    pen.scale(3, 3);
    const pointer = { driftX: 0, driftY: 0, x: 0, y: 0, active: false };
    let particles: ReturnType<typeof samplePhoto> = [];
    let visible = false;
    let request = 0;
    let startTime = 0;
    let previous = 0;

    function schedule() {
      if (visible && !request) request = requestAnimationFrame(draw);
    }

    function draw(now: number) {
      request = 0;
      if (!startTime) startTime = now;
      const elapsed = reduced ? 2 : (now - startTime) / 1000;
      const ease = 1 - Math.exp(-Math.min(now - previous, 60) / 90);
      previous = now;
      const ctx = pen!;
      ctx.clearRect(0, 0, count, count);
      pointer.driftX *= 1 - ease;
      pointer.driftY *= 1 - ease;
      let moving = false;
      let color = "";
      for (const point of particles) {
        const { x, y, seed } = point;
        let dx = 0;
        let dy = 0;
        if (pointer.active) {
          const vx = x - pointer.x;
          const vy = y - pointer.y;
          const distance = Math.sqrt(vx * vx + vy * vy);
          if (distance < radius) {
            const force =
              (1 - distance / radius) ** 2 *
              radius *
              (0.16 + seed * seed * 2.9);
            dx = ((vx - vy * 0.35) / (distance + 0.1) + pointer.driftX) * force;
            dy = ((vy + vx * 0.35) / (distance + 0.1) + pointer.driftY) * force;
          }
        }
        point.offsetX += (dx - point.offsetX) * ease;
        point.offsetY += (dy - point.offsetY) * ease;
        if (Math.abs(dx - point.offsetX) + Math.abs(dy - point.offsetY) > 0.04)
          moving = true;

        // Particles settle from the top down with a stagger within each row.
        const scatter =
          Math.max(
            0,
            1 - (elapsed - (y / count) * 0.36 - seed * 0.36) / 0.88,
          ) ** 3;
        const px = x + point.offsetX + point.dx * scatter;
        const py = y + point.offsetY + point.dy * scatter;
        if (color !== point.color) {
          color = point.color;
          ctx.fillStyle = color;
        }
        const size =
          scatter > 0.03 ||
          Math.abs(point.offsetX) + Math.abs(point.offsetY) > 1
            ? 0.68
            : 1;
        ctx.fillRect(
          Math.round(px * 3) / 3,
          Math.round(py * 3) / 3,
          size,
          size,
        );
      }
      if (!frame.dataset.ready) frame.dataset.ready = "true";
      if (elapsed < 1.6 || moving) schedule();
    }

    function enter() {
      if (!visible || !image.naturalWidth) return;
      if (!particles.length) particles = samplePhoto(image, count);
      startTime = 0;
      frame.dataset.entered = "true";
      schedule();
    }

    function pointAt(event: PointerEvent) {
      if (!event.isPrimary) return;
      const rect = surface.getBoundingClientRect();
      // Undo the tilt so the force follows the pointer even at the corners.
      const inverse = new DOMMatrix(
        getComputedStyle(frame).transform,
      ).inverse();
      const local = inverse.transformPoint({
        x: event.clientX - rect.left - rect.width / 2,
        y: event.clientY - rect.top - rect.height / 2,
      });
      pointer.driftX = Math.tanh(event.movementX / 14);
      pointer.driftY = Math.tanh(event.movementY / 14);
      pointer.x = (local.x / surface.clientWidth + 0.5) * count;
      pointer.y = (local.y / surface.clientHeight + 0.5) * count;
      pointer.active = true;
      schedule();
    }

    function release() {
      pointer.active = false;
      schedule();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          visible = false;
          pointer.active = false;
          cancelAnimationFrame(request);
          request = 0;
          delete frame.dataset.entered;
        } else if (!visible && entry.intersectionRatio >= 0.12) {
          visible = true;
          enter();
        }
      },
      { threshold: [0, 0.12] },
    );
    observer.observe(frame);
    image.addEventListener("load", enter);
    if (!reduced) {
      frame.addEventListener("pointermove", pointAt);
      frame.addEventListener("pointerdown", pointAt);
      frame.addEventListener("pointerleave", release);
      frame.addEventListener("pointercancel", release);
      frame.addEventListener("pointerup", release);
    }
    return () => {
      observer.disconnect();
      cancelAnimationFrame(request);
      image.removeEventListener("load", enter);
      frame.removeEventListener("pointermove", pointAt);
      frame.removeEventListener("pointerdown", pointAt);
      frame.removeEventListener("pointerleave", release);
      frame.removeEventListener("pointercancel", release);
      frame.removeEventListener("pointerup", release);
    };
  }, [reduced]);

  return (
    <figure className="portrait" ref={figure}>
      <div className="portrait-print">
        <div className="portrait-sun" />
        <Image
          ref={photo}
          src="/yedhu.jpg"
          alt="Yedhu Krishnan on a rooftop"
          fill
          sizes="(max-width: 760px) 89vw, 520px"
        />
        <canvas ref={canvas} aria-hidden="true" />
        <span className="portrait-stars" aria-hidden="true">
          ✦
        </span>
      </div>
    </figure>
  );
}
