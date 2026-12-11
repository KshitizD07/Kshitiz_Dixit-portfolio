import { useState } from 'react';
import './Showcase.css';
import { MaskedLineReveal, ScrubReveal } from './MotionPrimitives';

const feedbackItems = [
  {
    id: 1,
    name: 'Harshit Kasaundhan',
    role: 'Student',
    tag: 'UI/UX Experience',
    rating: '★★★★★',
    comment:
      'My experience with SkillSphere has been excellent. The platform is smooth, intuitive, and thoughtfully designed. I really appreciate the clean interface and the way everything is organized, which makes it easy and enjoyable to use.',
    teamResponse: null
  },
  {
    id: 2,
    name: 'Aman Singh',
    role: 'Student & Volunteer Contributor',
    institution: 'Babu Banarasi Das University, Lucknow',
    tag: 'Feature Suggestion • NEXUS',
    rating: '★★★★★',
    comment:
      "The UI is unique and good. The quick intro helped me understand the features better. What I liked the most was NEXUS, it'd be extremely useful in finding new members during hackathons and other events.",
    teamResponse:
      'Enhanced AI diagnostic prompt synthesis engine and initiated planning for dedicated mobile PWA workflows.'
  },
  {
    id: 3,
    name: 'Harsh Gupta',
    role: 'Student & Volunteer Contributor',
    institution: 'Babu Banarasi Das University, Lucknow',
    tag: 'Roadmap & Usability',
    rating: '★★★★★',
    comment:
      'The ui/ux is so smooth not facing any bugs or something and loved it using it!! The roadmap feature is very valuable!!',
    teamResponse:
      'Acknowledged user feedback shaping the platform iterations and optimized roadmap delivery.'
  },
  {
    id: 4,
    name: 'Himanshu Mishra',
    role: 'Student',
    institution: 'AKTU',
    tag: 'Proof-of-Work Verification',
    rating: '★★★★★',
    comment:
      'GitHub-based skill verification and proof-of-work makes SkillSphere much more meaningful than a traditional resume or networking platform. Real data gives authentic validation.',
    teamResponse:
      'Shipped standardized vertical page layouts, added Data Analyst/Engineer catalogues, and automated Jupyter notebook parsing directly from repos.'
  },
  {
    id: 5,
    name: 'Ashutosh Shukla',
    role: 'Student',
    tag: 'General Feedback',
    rating: '★★★★★',
    comment:
      'Clean, modern, and easy to navigate. The GitHub-based skill verification adds real value. Proof-of-work is the core pillar of verified portfolios.',
    teamResponse:
      'Continuous feature updates: team squad tools and live progress trackers to make verified skill building rewarding.'
  }
];

const SHOWCASE_SLIDES = [
  {
    id: 'skillsphere-1',
    platform: 'SkillSphere',
    title: 'SkillSphere: Skill Verification & Squad Platform',
    url: 'https://skill-sphere-v1.vercel.app',
    status: 'Live',
    image: '/images/skillsphere/landing-page.png',
    caption: 'GitHub-backed skill verification, roadmaps, and squad discovery.',
  },
  {
    id: 'opendoor-1',
    platform: 'Opendoor',
    title: 'Opendoor: Campus Housing & GatePass (Hero)',
    url: 'opendoor (In Development)',
    status: 'In Development',
    image: '/screenshots/opendoor1.png',
    caption: 'Floating 3D hostel wing showcase and unified topbar navigation.',
  },
  {
    id: 'opendoor-2',
    platform: 'Opendoor',
    title: 'Opendoor: Bed & Room Grid',
    url: 'opendoor/student/beds (In Development)',
    status: 'In Development',
    image: '/screenshots/opendoor2.png',
    caption: 'Concurrency-safe 10-minute bed soft locks with live floor filtering.',
  },
  {
    id: 'pinaka-1',
    platform: 'Pinaka',
    title: 'Pinaka: Project Studio & Ledger',
    url: 'https://pinaka-v1.vercel.app',
    status: 'In Development',
    image: '/screenshots/pinaka1.png',
    caption: 'Curated builder ecosystem and discovery ledger across Featured, Ongoing, Breakthrough, and Proposal tracks.',
  },
  {
    id: 'pinaka-2',
    platform: 'Pinaka',
    title: 'Pinaka: Project Detail & Build Logs',
    url: 'https://pinaka-v1.vercel.app',
    status: 'In Development',
    image: '/screenshots/pinaka2.png',
    caption: 'Project detail view with SkillSphere squad collaboration links and engineering standards.',
  },
];

const PLATFORM_DETAILS = {
  SkillSphere: {
    title: 'SkillSphere',
    tagline:
      'Build your verified skill profile. Prove what you know, identify your skill gaps, and form hackathon squads, backed by real GitHub telemetry.',
    pills: [
      'AWS EC2 (Ubuntu)',
      'Docker Compose',
      'Nginx Reverse Proxy',
      'GitHub Actions CI/CD',
      'PostgreSQL 16 & Redis 7',
      'Multi-Stage Alpine Builds',
    ],
    liveUrl: 'https://skill-sphere-v1.vercel.app/',
    liveLabel: 'Launch SkillSphere ↗',
    githubUrl: 'https://github.com/KshitizD07/Skill-Sphere',
    showReviews: true,
  },
  Opendoor: {
    title: 'Opendoor',
    tagline:
      'Campus housing and GatePass platform with concurrency-safe 10-minute bed soft locks, warden verification, and offline-ready QR gate passes.',
    pills: [
      'React + Vite',
      'Node.js + Express',
      'PostgreSQL',
      'Redis Soft Locks',
      'Framer Motion',
      'Three.js',
    ],
    liveUrl: null,
    liveLabel: 'In Development',
    githubUrl: 'https://github.com/KshitizD07/opendoor',
    showReviews: false,
  },
  Pinaka: {
    title: 'Pinaka',
    tagline:
      'An independent project studio and curated builder ecosystem. Organizes deployed systems, active prototypes, breakthroughs, and proposals in an editorial ledger wired directly to SkillSphere squads.',
    pills: [
      'Next.js 14',
      'React 18',
      'Tailwind CSS',
      'Discovery Ledger',
      'SkillSphere Squads',
      'Lifecycle Gates',
    ],
    liveUrl: 'https://pinaka-v1.vercel.app',
    liveLabel: 'Open Pinaka ↗',
    githubUrl: 'https://github.com/KshitizD07/pinaka',
    showReviews: false,
  },
};

function Showcase() {
  const [activeTab, setActiveTab] = useState('platform'); // 'platform' | 'feedback'
  const [slideIndex, setSlideIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currentSlide = SHOWCASE_SLIDES[slideIndex] ?? SHOWCASE_SLIDES[0];
  const currentDetails = PLATFORM_DETAILS[currentSlide.platform] || PLATFORM_DETAILS.SkillSphere;
  const prevSlide = () => setSlideIndex((i) => (i - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
  const nextSlide = () => setSlideIndex((i) => (i + 1) % SHOWCASE_SLIDES.length);

  return (
    <section className="showcase section" id="showcase">
      <div className="container">
        
        {/* Section Header */}
        <div className="showcase-header">
          <div className="showcase-badge">Live Platform & Impact</div>
          <MaskedLineReveal>
            <h2 className="section-title">Product Spotlight</h2>
          </MaskedLineReveal>
          <div className="section-divider"></div>
          <p className="section-subtitle">
            SkillSphere: Verified Skill Intelligence, Automated Cloud Deployments & Real User Traction
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="showcase-tabs">
          <button
            className={`tab-btn ${activeTab === 'platform' ? 'active' : ''}`}
            onClick={() => setActiveTab('platform')}
          >
            <span className="tab-icon">💻</span> Platform Overview
          </button>
          <button
            className={`tab-btn ${activeTab === 'feedback' ? 'active' : ''}`}
            onClick={() => setActiveTab('feedback')}
          >
            <span className="tab-icon">💬</span> User Feedback & Iterations
          </button>
        </div>

        {/* TAB 1: Platform Overview */}
        {activeTab === 'platform' && (
          <ScrubReveal index={0}>
            <div className="showcase-platform-view">
            <div className="platform-mockup-card">
              {/* Window Chrome Header */}
              <div className="mockup-header">
                <div className="window-dots">
                  <span className="dot dot-red"></span>
                  <span className="dot dot-yellow"></span>
                  <span className="dot dot-green"></span>
                </div>
                <div className="mockup-url-bar">
                  <span className="url-lock">🔒</span>
                  <span className="url-text">{currentSlide.url}</span>
                </div>
                <div className="status-pill online">
                  <span className="pulse-dot"></span> {currentSlide.status}
                </div>
              </div>

              {/* Platform Slide Controls */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  padding: '0.75rem 1rem',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {['SkillSphere', 'Opendoor', 'Pinaka'].map((plat) => {
                    const firstIdx = SHOWCASE_SLIDES.findIndex((s) => s.platform === plat);
                    const isActive = currentSlide.platform === plat;
                    return (
                      <button
                        key={plat}
                        type="button"
                        onClick={() => setSlideIndex(firstIdx)}
                        style={{
                          padding: '4px 12px',
                          borderRadius: '999px',
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                          border: `1px solid ${isActive ? 'rgba(0, 240, 255, 0.5)' : 'rgba(255, 255, 255, 0.15)'}`,
                          background: isActive ? 'rgba(0, 240, 255, 0.14)' : 'transparent',
                          color: isActive ? '#fff' : 'var(--text-secondary)',
                        }}
                      >
                        {plat}
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    style={{
                      padding: '4px 10px',
                      borderRadius: '4px',
                      border: '1px solid rgba(255, 255, 255, 0.18)',
                      background: 'transparent',
                      color: '#fff',
                      cursor: 'pointer',
                    }}
                  >
                    ←
                  </button>
                  <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                    {slideIndex + 1} / {SHOWCASE_SLIDES.length}
                  </span>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next slide"
                    style={{
                      padding: '4px 10px',
                      borderRadius: '4px',
                      border: '1px solid rgba(255, 255, 255, 0.18)',
                      background: 'transparent',
                      color: '#fff',
                      cursor: 'pointer',
                    }}
                  >
                    →
                  </button>
                </div>
              </div>

              {/* Slide Image Preview */}
              <div className="mockup-image-container">
                <img
                  key={currentSlide.id}
                  src={currentSlide.image}
                  alt={currentSlide.title}
                  className="mockup-image"
                  loading="lazy"
                />
                <div className="image-overlay-gradient"></div>
              </div>

              {/* Details & Architecture Specs */}
              <div className="mockup-footer-details">
                <div className="details-col main-info">
                  <h3 className="platform-title">{currentDetails.title}</h3>
                  <p className="platform-tagline">
                    {currentDetails.tagline}
                  </p>
                  
                  {/* Architecture & Infrastructure Pills */}
                  <div className="infra-pills">
                    {currentDetails.pills.map((pill) => (
                      <span key={pill} className="infra-pill">{pill}</span>
                    ))}
                  </div>
                </div>

                <div className="details-col actions">
                  {currentDetails.liveUrl ? (
                    <a
                      href={currentDetails.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary showcase-action-btn"
                    >
                      {currentDetails.liveLabel}
                    </a>
                  ) : (
                    <span className="btn btn-secondary showcase-action-btn" style={{ opacity: 0.75, cursor: 'default' }}>
                      {currentDetails.liveLabel}
                    </span>
                  )}
                  <a
                    href={currentDetails.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary showcase-action-btn"
                  >
                    View on GitHub ↗
                  </a>
                  {currentDetails.showReviews && (
                    <button
                      className="btn btn-secondary showcase-action-btn"
                      onClick={() => setActiveTab('feedback')}
                    >
                      Read User Reviews ({feedbackItems.length}) →
                    </button>
                  )}
                </div>
              </div>
            </div>
            </div>
          </ScrubReveal>
        )}

        {/* TAB 2: User Feedback & Iterations */}
        {activeTab === 'feedback' && (
          <div className="showcase-feedback-view">
            
            {/* Banner with board preview trigger */}
            <div className="feedback-hero-banner">
              <div className="banner-left">
                <div className="rating-highlight">
                  <span className="rating-stars">★★★★★</span>
                  <span className="rating-score">5.0 / 5.0</span>
                </div>
                <h3 className="banner-title">Authentic Community Feedback</h3>
                <p className="banner-desc">
                  Real feedback collected from engineering students and contributors at Babu Banarasi Das University and AKTU. Every review triggers continuous platform iterations.
                </p>
              </div>

              <div className="banner-right">
                <button
                  className="btn btn-secondary view-board-btn"
                  onClick={() => setIsModalOpen(true)}
                >
                  🔍 View Full Feedback Board
                </button>
              </div>
            </div>

            {/* Testimonials Grid */}
            <div className="testimonials-grid">
              {feedbackItems.map((item) => (
                <div key={item.id} className="testimonial-card">
                  <div className="testimonial-header">
                    <div className="user-avatar-circle">
                      {item.name.charAt(0)}
                    </div>
                    <div className="user-meta">
                      <h4 className="user-name">{item.name}</h4>
                      <div className="user-role-line">
                        <span className="user-role">{item.role}</span>
                        {item.institution && (
                          <span className="user-institution">• {item.institution}</span>
                        )}
                      </div>
                    </div>
                    <div className="testimonial-stars">{item.rating}</div>
                  </div>

                  <div className="testimonial-tag-row">
                    <span className="feedback-tag">{item.tag}</span>
                  </div>

                  <p className="testimonial-comment">"{item.comment}"</p>

                  {item.teamResponse && (
                    <div className="team-response-box">
                      <div className="response-badge">✓ Shipped to Production</div>
                      <p className="response-text">{item.teamResponse}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Embedded Board Snapshot Card */}
            <div className="board-preview-card" onClick={() => setIsModalOpen(true)}>
              <div className="preview-label">
                <span>📷 Full Verified Feedback Collage (Click to Expand)</span>
              </div>
              <img
                src="/images/skillsphere/feedback-board.jpg"
                alt="SkillSphere Feedback Board Collage"
                className="board-preview-img"
                loading="lazy"
              />
            </div>

          </div>
        )}

      </div>

      {/* Lightbox / Modal for Full Feedback Board */}
      {isModalOpen && (
        <div className="feedback-modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="feedback-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setIsModalOpen(false)}>
              ✕ Close
            </button>
            <div className="modal-header">
              <h3>SkillSphere: Verified Feedback & Response Board</h3>
              <p>Collage of real user interactions, suggestions, and resolved platform updates.</p>
            </div>
            <div className="modal-img-wrapper">
              <img
                src="/images/skillsphere/feedback-board.jpg"
                alt="SkillSphere Feedback Board Full View"
                className="modal-full-img"
              />
            </div>
          </div>
        </div>
      )}

    </section>
  );
}

export default Showcase;
