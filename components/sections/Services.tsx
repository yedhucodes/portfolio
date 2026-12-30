import { Workflow, ShoppingCart, Globe, ArrowRight } from "lucide-react";
import { completed } from "../work";
const offers = [
  {
    title: "Workflow automation",
    icon: Workflow,
    copy: "Connect WhatsApp orders, emails and invoices to the tools your team already uses.",
    examples: completed.slice(1),
  },
  {
    title: "Point of sale",
    icon: ShoppingCart,
    copy: "Run checkout, print receipts and keep stock counts in sync across your store.",
    examples: completed.slice(0, 1),
  },
  {
    title: "Web applications",
    icon: Globe,
    copy: "Build a web app with a React interface, an API and a database. I also handle deployment.",
    examples: [{ title: "Learning platforms", id: "experience" }],
  },
];
export default function Services() {
  return (
    <section className="block" id="services">
      <div className="wrap">
        <h2>
          My <span>services.</span>
        </h2>
        <div className="offers">
          {offers.map(({ title, icon: Icon, copy, examples }) => (
            <article key={title}>
              <Icon size={34} />
              <h3>{title}</h3>
              <p>{copy}</p>
              <div>
                {examples.map((example) => (
                  <a key={example.id} href={"#" + example.id}>
                    {example.title} ↗
                  </a>
                ))}
              </div>
              <a href="#contact">
                Discuss a project <ArrowRight size={18} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
