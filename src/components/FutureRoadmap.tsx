import React, { useState, useEffect } from 'react';

export const FutureRoadmap: React.FC = () => {
  const [activeId, setActiveId] = useState('match-stats');

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('vis');
        }
      });
    }, { threshold: 0.12 });

    const elements = document.querySelectorAll('.roadmap-section .reveal');
    elements.forEach(el => io.observe(el));

    return () => {
      elements.forEach(el => io.unobserve(el));
    };
  }, []);

  const roadmapItems = [
    {
      id: 'ai-stroke',
      num: '01',
      title: 'AI Stroke Detection',
      desc: 'Automatically detect and analyze every stroke with high accuracy.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 9V5h4M15 5h4v4M19 15v4h-4M9 19H5v-4" />
          <circle cx="11" cy="11" r="3.2" />
          <line x1="13.5" y1="13.5" x2="17.5" y2="17.5" />
        </svg>
      )
    },
    {
      id: 'smash-speed',
      num: '02',
      title: 'Smash Speed Analysis',
      desc: 'Measure smash speed, power, and consistency in real-time.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      )
    },
    {
      id: 'shot-class',
      num: '03',
      title: 'Shot Classification',
      desc: 'AI classifies shots including clear, drop, smash, drive and more.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17a2.5 2.5 0 0 0 3.5 3.5l2-2-3.5-3.5-2 2z" />
          <path d="M12.5 15L19 7a1 1 0 0 1 1.4 0h0a1 1 0 0 1 0 1.4l-8 6.6" />
          <path d="M10.5 13L15 4a1 1 0 0 1 1.4 0h0a1 1 0 0 1 0 1.4L13 11" />
          <path d="M9.1 14.5L5 19a1 1 0 0 0 0 1.4h0a1 1 0 0 0 1.4 0l4.1-3.9" />
        </svg>
      )
    },
    {
      id: 'match-stats',
      num: '04',
      title: 'Match Statistics',
      desc: 'Detailed match insights and performance statistics.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="13" width="4" height="8" rx="1" />
          <rect x="10" y="6" width="4" height="15" rx="1" />
          <rect x="17" y="11" width="4" height="10" rx="1" />
        </svg>
      )
    },
    {
      id: 'multi-cam',
      num: '05',
      title: 'Multi-Camera Support',
      desc: 'Record and analyze matches from multiple angles.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 8l-6 4 6 4V8z" />
          <rect x="2" y="6" width="14" height="12" rx="2" />
          <circle cx="7" cy="12" r="1" />
          <circle cx="11" cy="12" r="1" />
        </svg>
      )
    },
    {
      id: 'ai-coaching',
      num: '06',
      title: 'AI Coaching Assistant',
      desc: 'Personalized coaching recommendations powered by AI.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="9" width="18" height="11" rx="3" />
          <line x1="12" y1="5" x2="12" y2="9" />
          <circle cx="12" cy="4" r="1.5" fill="currentColor" />
          <circle cx="8" cy="14.5" r="1.5" fill="currentColor" />
          <circle cx="16" cy="14.5" r="1.5" fill="currentColor" />
          <path d="M10 17.5h4" />
          <line x1="1" y1="14" x2="3" y2="14" />
          <line x1="21" y1="14" x2="22" y2="14" />
        </svg>
      )
    }
  ];

  return (
    <section className="section roadmap-section" id="roadmap">
      {/* Centered Heading Layout */}
      <div className="roadmap-header-center reveal">
        <div className="roadmap-eyebrow-badge">
          <div className="roadmap-eyebrow-logo">
            <svg viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 7a6 6 0 1 0 0 8" stroke="white" strokeWidth="2.8" strokeLinecap="round"/>
              <circle cx="15" cy="11" r="2.2" fill="white"/>
            </svg>
          </div>
          <span>Future Roadmap</span>
        </div>
        <h2 className="roadmap-section-title">
          The Future of <span>Badminton Intelligence</span>
        </h2>
        <p className="roadmap-section-subtitle">
          We are building advanced AI-powered features to transform the way players,
          coaches, and academies analyze and improve performance.
        </p>
      </div>

      {/* Grid Timeline Cards Layout */}
      <div className="roadmap-grid-wrapper reveal">
        {/* Connector line sitting behind icon circles */}
        <div className="roadmap-line-connector">
          <div className="roadmap-line-dot" style={{ left: '16.67%' }}></div>
          <div className="roadmap-line-dot" style={{ left: '33.33%' }}></div>
          <div className="roadmap-line-dot" style={{ left: '50.00%' }}></div>
          <div className="roadmap-line-dot" style={{ left: '66.67%' }}></div>
          <div className="roadmap-line-dot" style={{ left: '83.33%' }}></div>
        </div>

        <div className="roadmap-grid">
          {roadmapItems.map((item) => (
            <div
              key={item.id}
              className={`roadmap-card ${item.id === activeId ? 'active' : ''}`}
              onClick={() => setActiveId(item.id)}
            >
              <div className="roadmap-card-icon-wrapper">
                <div className="roadmap-card-icon">
                  {item.icon}
                </div>
              </div>
              <div className="roadmap-card-num">{item.num}</div>
              <h3 className="roadmap-card-title">{item.title}</h3>
              <div className="roadmap-card-divider"></div>
              <p className="roadmap-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
