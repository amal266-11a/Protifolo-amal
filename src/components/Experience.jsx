import { useEffect, useRef } from "react";
import "./Experience.css";

function Experience() {
  const experienceRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = experienceRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();

      if (rect.top < window.innerHeight - 100) {
        section.classList.add("show");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="experience" id="experience" ref={experienceRef}>
      <h2 className="experience-title">Professional Experience</h2>

      <div className="experience-card">
        <div className="experience-heading">
          <div>
            <h3>Software Engineering Intern</h3>
            <p className="experience-company">Wadi Makkah</p>
          </div>
          <span className="experience-date">Jan 2026 – Jul 2026</span>
        </div>

        <p className="experience-summary">
          Completed cooperative training focused on full-stack and backend development,
          contributing to real-world software projects and collaborative product development.
          Contributed to <strong>Ruzma</strong>, a shared services platform supporting
          <strong> 3 user roles and 24 role-specific modules</strong>, with the project
          achieving a <strong>99/100</strong> final evaluation.
        </p>

        <ul className="experience-list">
          <li>Developed backend features and REST APIs using <strong>Node.js, Express.js, PostgreSQL, and Prisma</strong>.</li>
          <li>Worked across user, service, request, invoice, assignment, document, notification, and chat workflows.</li>
          <li>Used <strong>Git/GitHub, Figma, and n8n</strong> for version control, UI implementation, requirements, testing, and workflow automation.</li>
        </ul>

        <div className="experience-gallery">
          <figure>
            <img src="/experience/wadi-presentation.jpeg" alt="Presenting the project at Wadi Makkah" />
            <figcaption>Project presentation at Wadi Makkah</figcaption>
          </figure>
          <figure>
            <img src="/experience/wadi-award.jpeg" alt="Receiving first place recognition at Wadi Makkah" />
            <figcaption>Receiving first-place recognition for Platforms Code challenge</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export default Experience;
