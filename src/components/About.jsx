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
                I&apos;m Kshitiz, a B.Tech CSE student (Class of 2027) at BBD University, Lucknow.
              </p>
              <i>
                I build things I personally wanted resolved, whether that&apos;s adaptive traffic control using Reinforcement Learning, connecting students to recruiters through real GitHub repos instead of self-endorsed resumes, or distributed dev tools like Nucleus.
              </i>
            </div>
          </ScrubReveal>

          <div className="about-interests">
            <ScrubReveal index={1} direction="left">
              <div className="interest-item">
                <h3 className="interest-title">What I&apos;ve Built &amp; Led</h3>
                <p className="interest-description">
                  Across my studies I&apos;ve shipped across full-stack, RL, and systems: Opendoor, SkillSphere, Pinaka, and Nucleus. I also led our team to 1st place at the college level in SIH 2025, and built the Pandora 3D mode here as an artistic nod to my gaming hobby.
                </p>
              </div>
            </ScrubReveal>

            <ScrubReveal index={2} direction="right">
              <div className="interest-item">
                <h3 className="interest-title">Tactora &amp; Pinaka</h3>
                <p className="interest-description">
                  Longer term, I&apos;m building a business around Tactora with Pinaka at the center, acting as a parent ecosystem for my own projects and other developers&apos; work.
                </p>
              </div>
            </ScrubReveal>
          </div>

          <ScrubReveal index={3}>
            <div className="about-approach">
              <p className="about-text">
                Start with a real frustration, test it against actual constraints, and keep shipping.
              </p>
            </div>
          </ScrubReveal>
        </div>
      </div>
    </section>
  );
}

export default About;