"use client";

import { ArrowDownRight, Github, Asterisk } from "lucide-react";

import Core from "../Core";

const stack = [
  "Python",
  "React",
  "Next.js",
  "TypeScript",
  "Rust",
  "Node.js",
  "PostgreSQL",
  "n8n",
];
export default function Hero() {
  return (
    <section id="home" className="graph">
      <div className="wrap hero">
        <div className="intro">
          <div className="available mono">
            <i />
            Software Engineer at Raintech Software Pvt Ltd
          </div>
          <h1>
            <strong>Yedhu</strong> <span>Krishnan</span>
            <b>.</b>
          </h1>
          <p className="slogan">
            I build software that automates everyday work.
          </p>
          <div className="roles">
            From point-of-sale systems to desktop apps and WhatsApp workflows. I
            design, build and ship the software myself.
          </div>
          <div className="actions">
            <a className="btn primary" href="#projects">
              Explore Projects <ArrowDownRight />
            </a>
            <a
              className="btn"
              href="https://github.com/yedhucodes"
              target="_blank"
              rel="noreferrer"
            >
              <Github /> GitHub
            </a>
          </div>
        </div>
        <Core />
      </div>
      <div className="ribbon" aria-hidden="true">
        <div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i}>
              {stack.map((name) => (
                <span key={name}>
                  <Asterisk strokeWidth={3.5} />
                  {name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
