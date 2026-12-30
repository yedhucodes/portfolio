"use client";

import { ReactNode, useEffect, useSyncExternalStore } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribe(notify: () => void) {
  const query = matchMedia(motionQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

export function useMotionPreference() {
  return useSyncExternalStore(
    subscribe,
    () => matchMedia(motionQuery).matches,
    () => true,
  );
}

export default function SmoothScrolling({ children }: { children: ReactNode }) {
  const reduce = useMotionPreference();
  useEffect(() => {
    function reveal(hash: string) {
      const target = document.getElementById(hash.slice(1));
      if (target instanceof HTMLDetailsElement) target.open = true;
    }
    function openTarget(e: MouseEvent) {
      const anchor =
        e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (anchor instanceof HTMLAnchorElement) reveal(anchor.hash);
    }
    function onHash() {
      reveal(location.hash);
    }
    onHash();
    document.addEventListener("click", openTarget, true);
    window.addEventListener("hashchange", onHash);
    return () => {
      document.removeEventListener("click", openTarget, true);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);
  useEffect(() => {
    if (reduce) return;
    const buttons = document.querySelectorAll<HTMLElement>(
      "#contact .btn, .intro .btn",
    );
    function magnet(e: PointerEvent) {
      const button=e.currentTarget as HTMLElement;
      if (e.pointerType !== "mouse") return;
      const r = button.getBoundingClientRect();
      button.style.translate =
        ((e.clientX - r.left) / r.width - 0.5) * 10 +
        "px " +
        ((e.clientY - r.top) / r.height - 0.5) * 7 +
        "px";
    }
    function reset(e: PointerEvent) {
      (e.currentTarget as HTMLElement).style.removeProperty("translate");
    }
    buttons.forEach((b) => {
      b.addEventListener("pointermove", magnet);
      b.addEventListener("pointerleave", reset);
    });
    return () =>
      buttons.forEach((b) => {
        b.removeEventListener("pointermove", magnet);
        b.removeEventListener("pointerleave", reset);
        b.style.removeProperty("translate");
      });
  }, [reduce]);
  useEffect(() => {
    if (reduce) return;
    const lenis = new Lenis({ autoRaf: true, duration: 0.85, anchors: true });
    return () => lenis.destroy();
  }, [reduce]);

  return (
    <MotionConfig reducedMotion={reduce ? "always" : "never"}>
      {children}
    </MotionConfig>
  );
}
