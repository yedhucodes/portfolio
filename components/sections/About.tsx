import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import ParticlePortrait from "../ParticlePortrait";

export default function About() {
  return (
    <section className="block" id="about">
      <div className="wrap bio">
        <ParticlePortrait />
        <div className="bio-copy">
          <h2>
            About <span>me.</span>
          </h2>
          <p className="bio-lead">
            I’m <strong>Yedhu Krishnan</strong>, a software engineer at
            Raintech Software Pvt Ltd.
          </p>
          <p>
            My starting point is usually a task someone repeats every day. What
            happens after a customer sends a WhatsApp order? Who updates the
            stock when a sale goes through?
          </p>
          <p>
            I follow those steps, then build the parts that can run on their
            own.
          </p>
          <div className="actions">
            <a className="btn primary" href="#experience">
              My experience <ArrowDownRight />
            </a>
            <a className="btn" href="#contact">
              Collaborate <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
