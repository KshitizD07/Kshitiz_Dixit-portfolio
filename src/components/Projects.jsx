import { useState } from 'react';
import { PROJECTS } from '../data/projects';
import { MaskedLineReveal, ScrubReveal } from './MotionPrimitives';
import './Projects.css';

function Projects() {
  const [expandedProjects, setExpandedProjects] = useState({});

  const toggleProject = (projectId) => {
    setExpandedProjects((prev) => ({
      ...prev,
      [projectId]: !prev[projectId],
    }));
  };

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="projects-header">
          <MaskedLineReveal mode="scroll">
            <h2 className="section-title">Projects</h2>
          </MaskedLineReveal>
          <div className="section-divider"></div>
          <MaskedLineReveal mode="scroll" delay={0.08}>
            <p className="section-subtitle">
              Systems, tools, and full-stack builds
            </p>
          </MaskedLineReveal>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, idx) => {
            const isExpanded = expandedProjects[project.id] || false;

            return (
              <ScrubReveal key={project.id} index={idx} className="project-card">
                <div className="project-status">
                  <span
                    className={`status-badge status-${project.status
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, '-')}`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.hook}</p>

                <button
                  type="button"
                  className="expand-button"
                  onClick={() => toggleProject(project.id)}
                  style={{
                    background: 'none',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-secondary)',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    fontFamily: 'var(--font-mono)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginTop: '1rem',
                    marginBottom: isExpanded ? '1rem' : '0',
                    width: '100%',
                    justifyContent: 'center',
                    transition: 'border-color 0.2s ease, color 0.2s ease',
                  }}
                >
                  {isExpanded ? 'Hide Details ↑' : 'View Details ↓'}
                </button>

                {isExpanded && (
                  <div
                    className="project-expanded-content"
                    style={{
                      animation: 'fadeIn 0.2s ease-out',
                      borderTop: '1px solid var(--border-color)',
                      paddingTop: '1rem',
                    }}
                  >
                    {project.screenshots?.length > 0 && (
                      <div
                        style={{
                          marginBottom: '1rem',
                          display: 'grid',
                          gridTemplateColumns: project.screenshots.length > 1 ? 'repeat(auto-fit, minmax(220px, 1fr))' : '1fr',
                          gap: '0.75rem',
                        }}
                      >
                        {project.screenshots.map((src, i) => (
                          <img
                            key={src}
                            src={src}
                            alt={`${project.title} preview ${i + 1}`}
                            loading="lazy"
                            style={{
                              width: '100%',
                              borderRadius: '6px',
                              border: '1px solid var(--border-color)',
                              display: 'block',
                            }}
                          />
                        ))}
                      </div>
                    )}

                    <ul
                      className="project-text"
                      style={{
                        paddingLeft: '1.15rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        lineHeight: '1.55',
                      }}
                    >
                      {project.bullets.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>

                    <div className="project-section" style={{ marginTop: '1rem' }}>
                      <h4 className="project-label">Stack</h4>
                      <div className="project-tech">
                        {project.technologies.map((tech, index) => (
                          <span key={index} className="tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ marginTop: '1.25rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          className="project-link"
                          style={{
                            background: 'rgba(0, 240, 255, 0.1)',
                            border: '1px solid rgba(0, 240, 255, 0.3)',
                            padding: '0.4rem 0.8rem',
                            borderRadius: '4px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                          }}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live Site ↗
                        </a>
                      )}
                      {project.link && (
                        <a
                          href={project.link}
                          className="project-link"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '0.4rem 0',
                          }}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          GitHub Repo →
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </ScrubReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Projects;
