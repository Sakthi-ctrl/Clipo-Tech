import React from 'react';

export const CTABanner: React.FC = () => {
  return (
    <section className="section cta-section">
      <div className="cta-content-wrapper">
        <span className="eyebrow" style={{ color: 'var(--sky)' }}>Ready to Play Smarter?</span>
        <h2>Take Clipo to the Court</h2>
        <p>Join thousands of players, coaches, and academies already using Clipo to elevate their game.</p>
        <div className="cta-btns">
          <a href="#" className="btn-cta-wh" onClick={(e) => e.preventDefault()}>
            <svg width="18" height="18" fill="none" viewBox="0 0 18 18">
              <path d="M9 1v11m0 0L5.5 8.5M9 12l3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 15v.5A1.5 1.5 0 003.5 17h11a1.5 1.5 0 001.5-1.5V15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            Download for Android
          </a>
          <a href="#" className="btn-cta-ghost" onClick={(e) => e.preventDefault()}>
            <svg width="18" height="18" fill="none" viewBox="0 0 18 18">
              <path d="M9 1v11m0 0L5.5 8.5M9 12l3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 15v.5A1.5 1.5 0 003.5 17h11a1.5 1.5 0 001.5-1.5V15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            Download for iOS
          </a>
        </div>
      </div>
    </section>
  );
};
