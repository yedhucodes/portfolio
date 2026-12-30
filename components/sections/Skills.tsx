"use client";
import { apps, completed } from "../work";

import { useState } from "react";
import { motion } from "framer-motion";
import { type IconType } from "react-icons";
import {
  SiAndroid,
  SiClaude,
  SiCss,
  SiDjango,
  SiDotnet,
  SiFastapi,
  SiFigma,
  SiFirebase,
  SiFlask,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiKotlin,
  SiLangchain,
  SiMongodb,
  SiNextdotjs,
  SiNumpy,
  SiOpencv,
  SiOpenai,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRust,
  SiScikitlearn,
  SiSqlite,
  SiTauri,
  SiTypescript,
  SiWhatsapp,
  SiWordpress,
} from "react-icons/si";
import { DiIllustrator, DiPhotoshop } from "react-icons/di";
import { siN8n } from "simple-icons";
import {
  Binary,
  BookOpenText,
  Braces,
  CloudUpload,
  MessageSquareCode,
  PlugZap,
  Sailboat,
  SlidersHorizontal,
  Webhook,
  Layout,
  Server,
  BrainCircuit,
  Workflow,
  Database,
  Monitor,
  GitBranch,
  PenTool,
} from "lucide-react";

function N8nLogo({ color }: { color?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d={siN8n.path} />
    </svg>
  );
}

type Skill = { name: string; logo: IconType; color?: string };
const python = { name: "Python", logo: SiPython, color: "#4798d6" };
const typescript = { name: "TypeScript", logo: SiTypescript, color: "#388bef" };
const rust = { name: "Rust", logo: SiRust };

const categories = [
  {
    title: "Programming",
    icon: Binary,
    skills: [
      python,
      { name: "JavaScript", logo: SiJavascript, color: "#f7df1e" },
      typescript,
      rust,
      { name: "Kotlin", logo: SiKotlin, color: "#a578ff" },
    ],
  },
  {
    title: "Frontend",
    icon: Layout,
    skills: [
      { name: "React", logo: SiReact, color: "#61dafb" },
      { name: "Next.js", logo: SiNextdotjs },
      { name: "HTML", logo: SiHtml5, color: "#ff633c" },
      { name: "CSS", logo: SiCss, color: "#ac80ff" },
      { name: "Flutter", logo: SiFlutter, color: "#42b9f8" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "Flask", logo: SiFlask },
      { name: "Django", logo: SiDjango, color: "#44c793" },
      { name: "FastAPI", logo: SiFastapi, color: "#15b8a4" },
      { name: "REST", logo: Braces },
      { name: "GraphQL", logo: SiGraphql, color: "#fc44af" },
    ],
  },
  {
    title: "AI Engineering",
    icon: BrainCircuit,
    skills: [
      { name: "LangChain", logo: SiLangchain, color: "#82ceef" },
      { name: "RAG", logo: BookOpenText },
      { name: "Fine-tuning", logo: SlidersHorizontal },
      { name: "Prompt design", logo: MessageSquareCode },
      { name: "OpenCV", logo: SiOpencv, color: "#7d97ff" },
      { name: "scikit-learn", logo: SiScikitlearn, color: "#ffac40" },
      { name: "Pandas", logo: SiPandas, color: "#c69fff" },
      { name: "NumPy", logo: SiNumpy, color: "#61bbf0" },
      { name: "ChatGPT", logo: SiOpenai, color: "#27c59d" },
      { name: "Claude", logo: SiClaude, color: "#ef855c" },
      { name: "Gemini", logo: SiGooglegemini, color: "#879dff" },
      { name: "Midjourney", logo: Sailboat },
    ],
  },
  {
    title: "DevOps",
    icon: GitBranch,
    skills: [
      { name: "Git", logo: SiGit, color: "#f86246" },
      { name: "GitHub", logo: SiGithub },
      { name: "Deployment", logo: CloudUpload },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    skills: [
      { name: "MongoDB", logo: SiMongodb, color: "#4abb60" },
      { name: "PostgreSQL", logo: SiPostgresql, color: "#679fd5" },
      { name: "SQLite", logo: SiSqlite, color: "#6fc2ee" },
      { name: "Firebase", logo: SiFirebase, color: "#ffab25" },
      { name: "Room", logo: SiAndroid, color: "#3ddc84" },
    ],
  },
  {
    title: "Desktop Engineering",
    icon: Monitor,
    skills: [
      { name: "Tauri v2", logo: SiTauri, color: "#27c5dc" },
      rust,
      { name: "WPF", logo: SiDotnet, color: "#9b74ff" },
      typescript,
    ],
  },
  {
    title: "Automation",
    icon: Workflow,
    skills: [
      { name: "n8n", logo: N8nLogo, color: "#ff7592" },
      { name: "Webhooks", logo: Webhook },
      { name: "API integrations", logo: PlugZap },
      { name: "WhatsApp API", logo: SiWhatsapp, color: "#25d366" },
      python,
    ],
  },
  {
    title: "Design & CMS",
    icon: PenTool,
    skills: [
      { name: "Figma", logo: SiFigma, color: "#ff7651" },
      { name: "WordPress", logo: SiWordpress, color: "#4baad9" },
      { name: "Photoshop", logo: DiPhotoshop, color: "#31a8ff" },
      { name: "Illustrator", logo: DiIllustrator, color: "#ff9a00" },
    ],
  },
];

function SkillBadge({ name, logo: Logo, color }: Skill) {
  return (
    <span>
      <Logo aria-hidden="true" color={color} />
      {name}
    </span>
  );
}

export default function Skills() {
  const [active, setActive] = useState(0);
  const category = categories[active];
  const related = [...apps, ...completed].filter((project) =>
    category.skills.some((skill) => project.tags.includes(skill.name)),
  );
  return (
    <section id="skills" className="block graph">
      <div className="wrap">
        <h2>
          Skills <span>&amp; tools.</span>
        </h2>
        <div className="network">
          <div className="nodes">
            <i
              key={active}
              className="wire"
              aria-hidden="true"
              style={{
                top: ((Math.floor(active / 3) + 0.5) * 100) / 3 + "%",
                left: (((active % 3) + 0.5) * 100) / 3 + "%",
              }}
            />
            {categories.map(({ title, icon: Icon }, i) => (
              <button
                key={title}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  const offsets: Record<string, number> = {
                    ArrowLeft: -1,
                    ArrowRight: 1,
                    ArrowUp: -3,
                    ArrowDown: 3,
                  };
                  const offset = offsets[e.key];
                  if (!offset) return;
                  e.preventDefault();
                  const next =
                    (i + offset + categories.length) % categories.length;
                  setActive(next);
                  e.currentTarget.parentElement
                    ?.querySelectorAll("button")
                    [next].focus();
                }}
                aria-pressed={active === i}
                aria-controls="technologies"
              >
                <Icon />
                {title}
              </button>
            ))}
          </div>
          <div id="technologies" aria-live="polite">
            <motion.div
              key={active}
              initial={{ rotateX: -20, y: 10 }}
              animate={{ rotateX: 0, y: 0 }}
            >
              <category.icon size={48} />
              <h3>{category.title}</h3>
              <div className="tags">
                {category.skills.map((skill) => (
                  <SkillBadge key={skill.name} {...skill} />
                ))}
              </div>
              {related.length > 0 && (
                <div className="related">
                  {related.map((p) => (
                    <a href={"#" + p.id} key={p.id}>
                      {p.title} ↗
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
