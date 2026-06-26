import React from 'react';

export const Footer: React.FC = () => {
  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand-col">
          <div className="footer-logo-row">
            <a href="#" onClick={handleLogoClick} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div className="footer-logo-mark">
                <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
                  <path d="M15 7a6 6 0 1 0 0 8" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
                  <circle cx="15" cy="11" r="1.8" fill="white" />
                </svg>
              </div>
              <span className="footer-wordmark">CLIPO</span>
            </a>
          </div>
          <p className="footer-tagline">Secure Media Capture &amp; Cloud Clip Platform. Built for badminton players who take their game seriously.</p>
        </div>

        <div className="footer-col">
          <h4>Product</h4>
          <ul>
            <li><a href="#features" onClick={(e) => handleLinkClick(e, 'features')}>Features</a></li>
            <li><a href="#how-it-works" onClick={(e) => handleLinkClick(e, 'how-it-works')}>How It Works</a></li>
            <li><a href="#feed" onClick={(e) => handleLinkClick(e, 'feed')}>Clipo Feed</a></li>
            <li><a href="#pricing" onClick={(e) => handleLinkClick(e, 'pricing')}>Pricing</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Pro Member</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#" onClick={(e) => e.preventDefault()}>About</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Blog</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Press</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Careers</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Contact</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Support</h4>
          <ul>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Help Centre</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Privacy Policy</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Terms of Service</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Cookie Policy</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Report Issue</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">© 2026 Clipo. All rights reserved. A Badminton Tech Platform.</p>
        <div className="footer-links">
          <a href="#" onClick={(e) => e.preventDefault()}>Privacy</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Terms</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Sitemap</a>
        </div>
      </div>
    </footer>
  );
};
