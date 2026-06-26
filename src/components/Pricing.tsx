import React from 'react';

export const Pricing: React.FC = () => {
  return (
    <section className="section pricing-section" id="pricing">
      <div className="section-header">
        <span className="eyebrow">Pricing</span>
        <h2>Start free. Go Pro when you're ready.</h2>
        <p>Every player can start with Clipo at no cost. Upgrade to Pro for serious players who want unlimited recording and advanced tools.</p>
      </div>

      <div className="pricing-grid">
        {/* Free */}
        <div className="pricing-card">
          <div className="pricing-tier">Individual</div>
          <div className="pricing-name">Free</div>
          <div className="pricing-price">₹0</div>
          <div className="pricing-period">Free forever · No credit card needed</div>
          <div className="pricing-hr"></div>
          <ul className="pricing-list">
            <li>
              <div className="check-circle">
                <svg fill="none" viewBox="0 0 11 11" width="11" height="11">
                  <path d="M2 5.5l2.5 2.5 4.5-5" stroke="var(--royal)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              Live recording sessions
            </li>
            <li>
              <div className="check-circle">
                <svg fill="none" viewBox="0 0 11 11" width="11" height="11">
                  <path d="M2 5.5l2.5 2.5 4.5-5" stroke="var(--royal)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              Clipo clip saving (30s default)
            </li>
            <li>
              <div className="check-circle">
                <svg fill="none" viewBox="0 0 11 11" width="11" height="11">
                  <path d="M2 5.5l2.5 2.5 4.5-5" stroke="var(--royal)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              Up to 5 cloud clips per session
            </li>
            <li>
              <div className="check-circle">
                <svg fill="none" viewBox="0 0 11 11" width="11" height="11">
                  <path d="M2 5.5l2.5 2.5 4.5-5" stroke="var(--royal)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              Clipo Feed access
            </li>
            <li>
              <div className="check-circle">
                <svg fill="none" viewBox="0 0 11 11" width="11" height="11">
                  <path d="M2 5.5l2.5 2.5 4.5-5" stroke="var(--royal)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              Interval slider: 10s – 120s
            </li>
          </ul>
          <a href="#" className="btn-plan btn-plan-outline" onClick={(e) => e.preventDefault()}>Get Started Free</a>
        </div>

        {/* Pro */}
        <div className="pricing-card pro">
          <div className="pricing-tier">
            <span className="pro-badge-pill">✓ Pro Member</span>
          </div>
          <div className="pricing-name" style={{ marginTop: '10px' }}>Pro</div>
          <div className="pricing-price">₹299</div>
          <div className="pricing-period">per month · Cancel any time</div>
          <div className="pricing-hr"></div>
          <ul className="pricing-list">
            <li>
              <div className="check-circle">
                <svg fill="none" viewBox="0 0 11 11" width="11" height="11">
                  <path d="M2 5.5l2.5 2.5 4.5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              Everything in Free
            </li>
            <li>
              <div className="check-circle">
                <svg fill="none" viewBox="0 0 11 11" width="11" height="11">
                  <path d="M2 5.5l2.5 2.5 4.5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              Unlimited cloud clips
            </li>
            <li>
              <div className="check-circle">
                <svg fill="none" viewBox="0 0 11 11" width="11" height="11">
                  <path d="M2 5.5l2.5 2.5 4.5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              Full session recording mode
            </li>
            <li>
              <div className="check-circle">
                <svg fill="none" viewBox="0 0 11 11" width="11" height="11">
                  <path d="M2 5.5l2.5 2.5 4.5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              Priority upload processing
            </li>
            <li>
              <div className="check-circle">
                <svg fill="none" viewBox="0 0 11 11" width="11" height="11">
                  <path d="M2 5.5l2.5 2.5 4.5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              Advanced clip management
            </li>
            <li>
              <div className="check-circle">
                <svg fill="none" viewBox="0 0 11 11" width="11" height="11">
                  <path d="M2 5.5l2.5 2.5 4.5-5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              Public profile & social sharing
            </li>
          </ul>
          <a href="#" className="btn-plan btn-plan-white" onClick={(e) => e.preventDefault()}>Become Pro Member →</a>
        </div>
      </div>
    </section>
  );
};
