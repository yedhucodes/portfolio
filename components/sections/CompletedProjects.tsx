import { Cpu, Zap, Bot } from "lucide-react";

import { completed as projects } from "../work";
const icons = [Zap, Bot, Cpu];

export default function CompletedProjects() {
  return (
    <div id="building">
      <h3>Completed projects</h3>
      {projects.map((item, i) => {
        const Icon = icons[i];
        return (
          <details id={item.id} key={item.title}>
            <summary>
              <Icon size={20} />
              {item.title}
            </summary>
            <p>{item.description}</p>
            <div className="tags">
              {item.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </details>
        );
      })}
    </div>
  );
}
