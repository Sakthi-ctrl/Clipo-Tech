import React, { useEffect } from 'react';

export const Features: React.FC = () => {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('vis');
        }
      });
    }, { threshold: 0.12 });

    const elements = document.querySelectorAll('.features-section .reveal');
    elements.forEach(el => io.observe(el));

    return () => {
      elements.forEach(el => io.unobserve(el));
    };
  }, []);

  return (
    <section className="section features-section" id="features">
      <div className="section-header">
        <span className="eyebrow">Platform Features</span>
        <h2>Everything you need to capture your A-game</h2>
        <p>From a quick rally highlight to a full match archive — Clipo gives you the tools that work at the speed of the game.</p>
      </div>

      <div className="features-grid">
        <div className="feat-card reveal">
          <div className="feat-icon">
            <svg viewBox="0 0 26 26" fill="none" stroke="var(--royal)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="13" cy="13" r="10.5" />
              <path d="M10.5 9.5l7 3.5-7 3.5V9.5z" fill="var(--royal)" stroke="none" />
            </svg>
          </div>
          <h3>Instant Clipo Button</h3>
          <p>Tap Clipo during live play to instantly save the last 10–120 seconds of footage. Never lose a critical rally-winning moment to a forgotten recording.</p>
        </div>

        <div className="feat-card reveal">
          <div className="feat-icon">
            <svg viewBox="0 0 26 26" fill="none" stroke="var(--royal)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="5" width="17" height="15" rx="2" />
              <path d="M19 10.5l5-2.5v10l-5-2.5" />
              <circle cx="10" cy="12.5" r="2.5" />
            </svg>
          </div>
          <h3>Live Recording Mode</h3>
          <p>Real-time camera viewfinder with timer overlay and corner markers. Switch between Public and Private mode any time without interrupting your session.</p>
        </div>

        <div className="feat-card reveal">
          <div className="feat-icon">
            <svg viewBox="0 0 26 26" fill="none" stroke="var(--royal)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 3h6v6M23 3L14 12" />
              <path d="M19 15v5a2 2 0 01-2 2H7a2 2 0 01-2-2V8a2 2 0 012-2h5" />
            </svg>
          </div>
          <h3>Cloud Upload & Backup</h3>
          <p>Sessions upload automatically to secure cloud storage when recording ends. Access your full clip library from any device, any time — nothing is ever lost.</p>
        </div>

        <div className="feat-card reveal">
          <div className="feat-icon">
            <svg viewBox="0 0 26 26" fill="none" stroke="var(--royal)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 7h18M4 13h18M4 19h10" />
              <circle cx="20" cy="19" r="3" />
              <path d="M20 16v3l1.5 1.5" />
            </svg>
          </div>
          <h3>Clipo Feed</h3>
          <p>A social feed built for badminton players. Like, download, and share clips with teammates, coaches, or your public audience in a clean scrollable view.</p>
        </div>

        <div className="feat-card reveal">
          <div className="feat-icon">
            <svg viewBox="0 0 26 26" fill="none" stroke="var(--royal)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="13" cy="13" r="10.5" />
              <path d="M13 7.5v5.5l3.5 3.5" />
            </svg>
          </div>
          <h3>Configurable Intervals</h3>
          <p>Slide the interval from 10s all the way to 120s. Whether you want tight highlights or full point coverage, you set the buffer that matches your game.</p>
        </div>

        <div className="feat-card reveal">
          <div className="feat-icon">
            <svg viewBox="0 0 26 26" fill="none" stroke="var(--royal)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2l2.8 6.2 6.7.97-4.87 4.72 1.15 6.67L13 17.5l-5.78 3.06 1.15-6.67L3.5 9.17l6.7-.97z" />
            </svg>
          </div>
          <h3>Pro Member Perks</h3>
          <p>Go Pro for unlimited cloud clips, full session recording mode, priority upload processing, advanced clip management, and a public shareable profile.</p>
        </div>
      </div>
    </section>
  );
};
