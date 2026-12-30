const milestones = [
  ["Software Engineer", "Raintech Software Pvt Ltd · Present"],
  [
    "Freelance projects",
    "I’ve spent over three years building software for clients, with 15+ live projects. My work includes retail checkout systems, WhatsApp order routing and learning platforms with quizzes and progress tracking.",
  ],
  [
    "Machine learning projects",
    "I used Flask and scikit-learn to estimate used car prices, and OpenCV with Hough transforms to detect road lanes.",
  ],
  [
    "Mentoring and competitions",
    "I’ve mentored hackathon participants and won a business idea competition.",
  ],
];
export default function Experience() {
  return (
    <section id="experience" className="block graph">
      <div className="wrap split">
        <h2>
          Experience<span>.</span>
        </h2>
        <ol className="timeline">
          {milestones.map(([title, body]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
