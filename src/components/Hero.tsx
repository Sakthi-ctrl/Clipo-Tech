import React from 'react';
import heroImg from '../assets/Hero section - image.png';

interface HeroProps {
  onCapture?: () => void;
  clipsCount?: number;
}

export const Hero: React.FC<HeroProps> = () => {
  const handleWatchDemoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('feed');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="hero">
      {/* Shuttle arc SVG overlay */}
      <svg className="hero-arc-svg" viewBox="0 0 1200 800" preserveAspectRatio="none">
        <path className="arc-path" d="M 80 720 Q 280 120 520 360 Q 760 600 950 100" />
        <circle className="arc-dot" cx={950} cy={100} r={5} />
      </svg>
      <div className="deco-ring deco-ring-1"></div>
      <div className="deco-ring deco-ring-2"></div>

      {/* Left: Copy */}
      <div className="hero-content">
        <div className="hero-pill">
          <div className="hero-pill-dot"></div>
          <span className="hero-pill-text"><strong>Badminton Tech</strong> · Video Platform</span>
        </div>

        <h1>Capture Every<br /><em>Game-Changing</em><br />Moment</h1>

        <p className="hero-sub">
          Clipo is the smart way to record, save, and share your badminton sessions.
          One tap saves the last 30 seconds — so you never miss a highlight again.
        </p>

        <div className="hero-btns">
          <a href="#" className="btn-primary-lg" onClick={(e) => e.preventDefault()}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download Clipo
          </a>
          <a href="#feed" className="btn-ghost-lg" onClick={handleWatchDemoClick}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '4px' }}>
              <circle cx="12" cy="12" r="10" />
              <polygon points="10 8 16 12 10 16 10 8" />
            </svg>
            Watch Demo
          </a>
        </div>

        {/* Social Proof */}
        <div className="hero-social-proof">
          <div className="proof-avatars">
            <div className="proof-avatar" style={{ background: 'linear-gradient(135deg, #FDBA74, #F97316)' }}>S</div>
            <div className="proof-avatar" style={{ background: 'linear-gradient(135deg, #7DD3FC, #0284C7)' }}>K</div>
            <div className="proof-avatar" style={{ background: 'linear-gradient(135deg, #6EE7B7, #059669)' }}>A</div>
            <div className="proof-avatar" style={{ background: 'linear-gradient(135deg, #FDA4AF, #E11D48)' }}>P</div>
          </div>
          <div className="proof-text">
            Trusted by <strong>500+</strong> players <br />
            and <strong>50+</strong> academies worldwide
          </div>
        </div>

        <div className="hero-kpis">
          <div>
            <div className="kpi-val">30s</div>
            <div className="kpi-lbl">Default clip buffer</div>
          </div>
          <div className="kpi-sep"></div>
          <div>
            <div className="kpi-val">120s</div>
            <div className="kpi-lbl">Max interval</div>
          </div>
          <div className="kpi-sep"></div>
          <div>
            <div className="kpi-val">∞</div>
            <div className="kpi-lbl">Cloud storage (Pro)</div>
          </div>
        </div>
      </div>

      {/* Right: Static Hero Image */}
      <div className="hero-visual">
        <img src={heroImg} alt="Clipo App Mockup" className="hero-static-image" />
      </div>
    </section>
  );
};

