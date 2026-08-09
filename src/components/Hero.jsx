import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
     <div className="hero-content">

  <div className="top-badge">
    Cooperative Training Student (wadi makkah)
  </div>

  <h1 className="hero-title typing">Amal Al-shreef</h1>

  <p className="hero-subtitle">Full-Stack Developer & UI/UX Designer</p>

  <p className="hero-bio fade-in">
    A Computer Science student at Umm Al-Qura University with hands-on experience in full-stack and backend development, UI/UX design, and workflow automation.
  </p>

  <div className="hero-buttons">
    <a href="#projects" className="btn primary">View Projects</a>
    <a href="\amal_adel_alshreif_FlowCV_Resume_2026-08-09 (4).pdf" className="btn secondary">Download CV</a>
  </div>

</div>


      <div className="hero-image">
        <img src="\avatar.png" alt="Amal Avatar" />
      </div>
    </section>
  );
}

export default Hero;