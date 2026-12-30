"use client";

import { useMotionPreference } from "@/components/SmoothScrolling";

import dynamic from "next/dynamic";
import { Component, ReactNode, useEffect, useRef, useState } from "react";

import { CodeXml } from "lucide-react";
import { stackFaces } from "./stackIcons";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

class SceneBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function Core() {
  const reduce = useMotionPreference();
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const controls = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.WebGL2RenderingContext) return;
    const probe = document.createElement("canvas").getContext("webgl2");
    if (!probe) return;
    probe.getExtension("WEBGL_lose_context")?.loseContext();
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(stage.current!);
    const frame = requestAnimationFrame(() => {
      setReady(false);
      setLive(true);
    });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="stage" ref={stage}>
      <div className="orbit" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="orbit second" aria-hidden="true" />
      <div className="spark" aria-hidden="true" />
      <div className="spark small" aria-hidden="true" />
      <div className="spark white" aria-hidden="true" />
      <div className="spark tiny" aria-hidden="true" />
      {(!live || !ready) && (
        <div className="still" aria-hidden="true">
          {Object.entries(stackFaces).map(([face, icons]) => (
            <div className={face} key={face}>
              {icons.map((icon) => (
                <i key={icon?.title ?? "code"}>
                  {icon ? (
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d={icon.path} />
                    </svg>
                  ) : (
                    <CodeXml />
                  )}
                </i>
              ))}
            </div>
          ))}
        </div>
      )}
      {live && (
        <SceneBoundary onFailure={() => setReady(false)}>
          <Scene
            controls={controls}
            visible={visible}
            reduce={reduce}
            onReady={setReady}
          />
        </SceneBoundary>
      )}
      <div
        className="cube-input"
        ref={controls}
        role="group"
        aria-label="Interactive 3D technology stack cube. Swipe a layer to turn it or drag outside the cube to rotate. Use arrow keys to rotate and F, R, U, B, L, D to turn a face. Shift reverses a turn. Home resets the cube."
        tabIndex={ready ? 0 : -1}
        hidden={!ready}
      />
    </div>
  );
}
