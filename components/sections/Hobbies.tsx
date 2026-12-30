import { Gamepad2, Tv2, Clapperboard, PenTool } from "lucide-react";

const hobbies = [
  {
    icon: Clapperboard,
    title: "Video Editing",
    description:
      "I edit video in Premiere Pro and use After Effects for motion graphics.",
  },
  {
    icon: PenTool,
    title: "Graphic Design",
    description:
      "I like working on typography, brand identities and social graphics.",
  },
  {
    icon: Gamepad2,
    title: "Gaming",
    description:
      "On PC, I switch between competitive shooters, RPGs and indie games.",
  },
  {
    icon: Tv2,
    title: "Anime",
    description:
      "I’m drawn to psychological thrillers and the world-building in shonen series.",
  },
];

export default function Hobbies() {
  return (
    <section id="hobbies" className="block">
      <div className="wrap split">
        <h2>
          Beyond <span>code.</span>
        </h2>
        <div>
          {hobbies.map((hobby) => (
            <details key={hobby.title}>
              <summary>
                <hobby.icon size={20} />
                {hobby.title}
              </summary>
              <p>{hobby.description}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
