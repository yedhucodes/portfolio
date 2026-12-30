"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  ArrowUpRight,
  Github,
  AudioLines,
  Database,
  Wallet,
} from "lucide-react";
import { apps } from "../work";
import CompletedProjects from "./CompletedProjects";
import { useMotionPreference } from "../SmoothScrolling";

const bands = ["31", "62", "125", "250", "500", "1k", "2k", "4k", "8k", "16k"];
function Equalizer() {
  const [levels, setLevels] = useState([6, 4, 2, -2, -4, -1, 3, 5, 3, 6]);
  return (
    <>
      <div className="instrument">
        <AudioLines /> LAYAM{" "}
        <button onClick={() => setLevels(bands.map(() => 0))}>Reset</button>
      </div>
      <div className="wave" aria-hidden="true">
        {Array.from({ length: 80 }, (_, i) => (
          <i
            key={i}
            style={{
              height:
                Math.round(
                  (15 +
                    Math.abs(Math.sin(i * 0.28) * Math.cos(i * 1.22)) * 56) *
                    (1 + levels[Math.floor(i / 8)] / 26),
                ) + "%",
            }}
          />
        ))}
      </div>
      <div className="sliders">
        {bands.map((band, i) => (
          <label key={band}>
            <input
              type="range"
              min="-12"
              max="12"
              aria-label={band + " Hz gain"}
              aria-valuetext={levels[i] + " dB"}
              value={levels[i]}
              onChange={(e) =>
                setLevels(
                  levels.map((v, j) => (i === j ? Number(e.target.value) : v)),
                )
              }
            />
            {band}
          </label>
        ))}
      </div>
    </>
  );
}
const tables = {
  Products: [
    ["Item", "Qty", "Price"],
    ["Notebook", 18, "₹120"],
    ["Marker", 42, "₹60"],
    ["Pencil", 65, "₹10"],
  ],
  Orders: [
    ["Order", "Items", "Status"],
    ["#104", 2, "Paid"],
    ["#105", 4, "Open"],
    ["#106", 1, "Paid"],
  ],
};
function ExportTable() {
  const [name, select] = useState<keyof typeof tables>("Products");
  const rows = tables[name];
  return (
    <>
      <div className="instrument">
        <Database /> DataBridge
      </div>
      <div className="switches">
        {(["Products", "Orders"] as const).map((key) => (
          <button
            key={key}
            aria-pressed={key === name}
            onClick={() => select(key)}
          >
            {key}
          </button>
        ))}
      </div>
      <table key={name} aria-label={name}>
        <thead>
          <tr>
            {rows[0].map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.slice(1).map((row) => (
            <tr key={row[0]}>
              {row.map((c, i) => (
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <a
        download={name + ".csv"}
        href={
          "data:text/csv;charset=utf-8," +
          encodeURIComponent(
            "\uFEFF" + rows.map((r) => r.join(",")).join("\r\n"),
          )
        }
      >
        Export 3 rows ↓ CSV
      </a>
    </>
  );
}
const entries = [
  { item: "Lunch", type: "Food", amount: 240 },
  { item: "Metro", type: "Travel", amount: 60 },
  { item: "Coffee", type: "Food", amount: 110 },
  { item: "Taxi", type: "Travel", amount: 320 },
];
function Expenses() {
  const [filter, set] = useState("All");
  const shown = entries.filter((e) => filter === "All" || e.type === filter);
  return (
    <>
      <div className="instrument">
        <Wallet /> Spending
      </div>
      <div className="switches">
        {["All", "Food", "Travel"].map((key) => (
          <button
            key={key}
            aria-pressed={filter === key}
            onClick={() => set(key)}
          >
            {key}
          </button>
        ))}
      </div>
      <output>₹{shown.reduce((sum, e) => sum + e.amount, 0)}</output>
      {shown.map((e) => (
        <div className="expense" key={e.item}>
          {e.item}
          <span>
            <i style={{ width: e.amount / 3.2 + "%" }} />
          </span>
          ₹{e.amount}
        </div>
      ))}
    </>
  );
}
const previews = [Equalizer, ExportTable, Expenses];
function Preview({ index }: { index: number }) {
  const reduce = useMotionPreference();
  const Panel = previews[index];
  function tilt(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse" || e.buttons) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--turn",
      ((e.clientX - rect.left) / rect.width - 0.5) * 8 + "deg",
    );
    e.currentTarget.style.setProperty(
      "--pitch",
      (0.5 - (e.clientY - rect.top) / rect.height) * 6 + "deg",
    );
  }
  return (
    <div
      className={"preview " + apps[index].id}
      onPointerMove={tilt}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--turn");
        e.currentTarget.style.removeProperty("--pitch");
      }}
    >
      <div className="device">
        <Panel />
      </div>
      <small className="mono">
        Interactive illustration ·{" "}
        {["Adjust the bands", "Sample data", "Sample data"][index]}
      </small>
    </div>
  );
}
export default function Projects() {
  const list = useRef<HTMLDivElement>(null);
  const [active, set] = useState(0);
  useEffect(() => {
    const group = list.current!;
    const descriptions = Array.from(group.querySelectorAll("article"));
    const desktop = matchMedia("(min-width:901px) and (min-height:650px)");
    function update() {
      if (!desktop.matches) return;
      const bounds = group.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > innerHeight) return;
      const distances = descriptions.map((node) => {
        const rect = node.getBoundingClientRect();
        return Math.abs(rect.top + rect.height / 2 - innerHeight * 0.55);
      });
      set(distances.indexOf(Math.min(...distances)));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(group);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <section id="projects" className="block">
      <div className="wrap">
        <h2>
          Selected <span>projects.</span>
        </h2>
        <div className="showcase" ref={list}>
          {apps.map((app, i) => (
            <div className="work-row" key={app.id} data-active={i === active}>
              <article id={app.id}>
                <div className="mono">
                  0{i + 1} / {app.platform}
                </div>
                <h3>{app.title}</h3>
                <p>{app.description}</p>
                <div className="tags">
                  {app.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <details>
                  <summary>Technical details</summary>
                  <p>{app.detail}</p>
                </details>
                <a
                  href={"https://github.com/yedhucodes/" + app.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={18} /> View on GitHub <ArrowUpRight size={17} />
                </a>
              </article>
              <Preview index={i} />
            </div>
          ))}
        </div>
        <CompletedProjects />
      </div>
    </section>
  );
}
