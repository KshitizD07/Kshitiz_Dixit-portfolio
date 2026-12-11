import './About.css';
import { MaskedLineReveal, ScrubReveal } from './MotionPrimitives';

function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-header">
          <MaskedLineReveal>
            <h2 className="section-title">About</h2>
          </MaskedLineReveal>
          <div className="section-divider"></div>
        </div>
        <div className="about-content">
          <ScrubReveal index={0}>
            <div className="about-intro">
              <p className="about-text highlight">
                I like building systems that hold up under real constraints.
              </p>
              <i>I spend most of my time shipping full-stack products, developer tools, and practical systems that solve real problems.</i>
            </div>
          </ScrubReveal>

          <div className="about-interests">
            <ScrubReveal index={1} direction="left">
              <div className="interest-item">
                <h3 className="interest-title">Systems & Architecture</h3>
                <p className="interest-description">
                  From 10-minute concurrency-safe bed locks in Opendoor to Dockerized GitHub telemetry pipelines in SkillSphere, I care about how things behave when real users hit them.
                </p>
              </div>
            </ScrubReveal>

            <ScrubReveal index={2} direction="right">
              <div className="interest-item">
                <h3 className="interest-title">Product & Tooling</h3>
                <p className="interest-description">
                  Whether it is an editorial project ledger like Pinaka or an adaptive traffic prototype like IntelliLight, I like turning messy workflows into clean, reliable software.
                </p>
              </div>
            </ScrubReveal>
          </div>

          <ScrubReveal index={3}>
            <div className="about-approach">
              <p className="about-text">
                Every project starts with a concrete problem, gets tested in the open, and is shipped with clean architecture.
              </p>
            </div>
          </ScrubReveal>
        </div>
      </div>
    </section>
  );
}

export default About;