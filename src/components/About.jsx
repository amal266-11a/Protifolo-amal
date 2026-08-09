import { useEffect, useRef } from "react";
import "./About.css";

function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = aboutRef.current;
      const rect = section.getBoundingClientRect();

      if (rect.top < window.innerHeight - 100) {
        section.classList.add("show");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="about" id="about" ref={aboutRef}>
      <div className="about-content">
        <h2 className="about-title">About Me</h2>

        <p className="about-text">
          I'm Amal Al-shreef, a third-year Computer Science student at Umm Al-Qura University.
          I work across frontend and backend development, with experience in React, Node.js, Express.js, PostgreSQL, and modern UI/UX design.
        </p>

        <p className="about-text">
          I enjoy turning real-world requirements into practical software, combining clean interfaces with reliable backend functionality and automation.
        </p>
      </div>
    </section>
  );
}

export default About;
