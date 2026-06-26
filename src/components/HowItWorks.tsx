import React, { useEffect } from 'react';

export const HowItWorks: React.FC = () => {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('vis');
        }
      });
    }, { threshold: 0.12 });

    const elements = document.querySelectorAll('.how-section .reveal');
    elements.forEach(el => io.observe(el));

    return () => {
      elements.forEach(el => io.unobserve(el));
    };
  }, []);

  const steps = [
    {
      num: '01',
      title: 'Create Session',
      desc: 'Create a new session and configure your settings.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="19" y2="10" />
          <path d="M16 19h6M19 16v6" />
        </svg>
      )
    },
    {
      num: '02',
      title: 'Start Recording',
      desc: 'Start recording your practice or match effortlessly.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 7l-7 5 7 5V7z" />
          <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
        </svg>
      )
    },
    {
      num: '03',
      title: 'Save Highlights',
      desc: 'Instantly save key moments and important rallies.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      )
    },
    {
      num: '04',
      title: 'Upload to Cloud',
      desc: 'Your clips are securely uploaded to the cloud.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 16l-4-4-4 4M12 12v9" />
          <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
        </svg>
      )
    },
    {
      num: '05',
      title: 'Review & Improve',
      desc: 'Review, analyze and improve your performance.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3v18h18" />
          <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" />
        </svg>
      )
    }
  ];

  return (
    <section className="section how-section" id="how-it-works">
      <div className="section-header">
        <span className="eyebrow-pill reveal">How It Works</span>
        <h2 className="reveal">From court to cloud in seconds</h2>
        <p className="reveal">Five simple steps stand between you and a highlight reel of your best badminton moments.</p>
      </div>

      <div className="steps-flow-container reveal">
        {steps.map((step, index) => (
          <React.Fragment key={step.num}>
            <div className="step-flow-card">
              <div className="step-flow-circle">
                <div className="step-flow-circle-inner">
                  {step.icon}
                </div>
              </div>
              <div className="step-flow-num">{step.num}</div>
              <h3 className="step-flow-title">{step.title}</h3>
              <p className="step-flow-desc">{step.desc}</p>
            </div>
            {index < 4 && (
              <div className="step-flow-arrow">
                <svg width="48" height="8" fill="none" viewBox="0 0 48 8">
                  <path
                    d="M0 4h42m0 0l-4-4m4 4l-4 4"
                    stroke="var(--royal)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};
