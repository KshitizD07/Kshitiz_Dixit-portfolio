import { memo, useState } from 'react';
import { PROJECTS } from '../../data/projects';
import { MaskedLineReveal, ScrubReveal } from '../../components/MotionPrimitives';

interface SectionProps {
  isActive: boolean;
  onProjectHover: (isHovering: boolean) => void;
}

function ProjectsBase({ isActive, onProjectHover }: SectionProps) {
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({});

  const toggleProject = (projectId: string) => {
    setExpandedProjects((prev) => ({
      ...prev,
      [projectId]: !prev[projectId],
    }));
  };

  return (
    <section className={`section ${isActive ? 'section-active' : ''}`}>
      <MaskedLineReveal mode="scroll">
        <h2>Projects</h2>
      </MaskedLineReveal>
      <div className="content-card">
        <div className="projects-container">
          {PROJECTS.map((project, idx) => {
            const isExpanded = expandedProjects[project.id] || false;

            return (
              <ScrubReveal
                key={project.id}
                index={idx}
                className="project-item"
                onMouseEnter={() => onProjectHover(true)}
                onMouseLeave={() => onProjectHover(false)}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.75rem',
                    textAlign: 'center',
                  }}
                >
                  <h3>{project.title}</h3>
                  <span
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--color-accent)',
                      border: '1px solid var(--color-accent)',
                      padding: '2px 8px',
                      borderRadius: '4px',
                    }}
                  >
                    {project.status}
                  </span>
                </div>

                <p style={{ marginBottom: '1rem', color: 'var(--color-text-primary)', textAlign: 'center' }}>
                  {project.hook}
                </p>

                <button
                  type="button"
                  onClick={() => toggleProject(project.id)}
                  style={{
                    background: 'none',
                    border: '1px solid rgba(212, 163, 115, 0.4)',
                    color: 'var(--color-accent)',
                    padding: '8px 16px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontFamily: 'var(--font-title)',
                    width: '100%',
                    maxWidth: '360px',
                    textAlign: 'center',
                    transition: 'background-color 0.2s ease',
                    marginBottom: isExpanded ? '1rem' : '0',
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(212, 163, 115, 0.1)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  {isExpanded ? 'Hide Details ↑' : 'View Details ↓'}
                </button>

                {isExpanded && (
                  <div
                    style={{
                      borderTop: '1px solid rgba(212, 163, 115, 0.2)',
                      paddingTop: '1rem',
                      animation: 'fadeIn 0.2s ease-out',
                      textAlign: 'left',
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
                        {project.screenshots.map((src: string, i: number) => (
                          <img
                            key={src}
                            src={src}
                            alt={`${project.title} preview ${i + 1}`}
                            loading="lazy"
                            style={{
                              width: '100%',
                              borderRadius: '6px',
                              border: '1px solid rgba(212, 163, 115, 0.25)',
                              display: 'block',
                            }}
                          />
                        ))}
                      </div>
                    )}

                    <ul
                      style={{
                        paddingLeft: '1.2rem',
                        marginBottom: '1.25rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.45rem',
                        fontSize: '0.96rem',
                        lineHeight: '1.55',
                      }}
                    >
                      {project.bullets.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>

                    <div style={{ marginBottom: '1.25rem', textAlign: 'center' }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
                        {project.technologies.map((tech, index) => (
                          <span
                            key={index}
                            style={{
                              background: 'rgba(212, 163, 115, 0.1)',
                              border: '1px solid rgba(212, 163, 115, 0.3)',
                              padding: '0.2rem 0.6rem',
                              fontSize: '0.85rem',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            background: 'rgba(212, 163, 115, 0.15)',
                            border: '1px solid rgba(212, 163, 115, 0.4)',
                            padding: '0.3rem 0.8rem',
                            color: 'var(--color-accent)',
                            textDecoration: 'none',
                            fontWeight: 'bold',
                            display: 'inline-block',
                            fontSize: '0.9rem',
                          }}
                        >
                          Live Site ↗
                        </a>
                      )}
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: 'var(--color-accent)',
                            textDecoration: 'none',
                            fontWeight: 'bold',
                            display: 'inline-block',
                            padding: '0.3rem 0',
                          }}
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

export const Projects = memo(ProjectsBase);
