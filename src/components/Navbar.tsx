import React, { useState, useEffect } from 'react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav id="main-nav" className={isScrolled ? 'scrolled' : ''}>
      <a href="#" className="nav-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
        <div className="logo-mark">
          <svg viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 7a6 6 0 1 0 0 8" stroke="white" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="15" cy="11" r="1.8" fill="white"/>
          </svg>
        </div>
        <span className="logo-wordmark">CLIP<span>O</span></span>
      </a>

      <ul className="nav-links">
        <li><a href="#features" onClick={(e) => handleAnchorClick(e, 'features')}>Features</a></li>
        <li><a href="#how-it-works" onClick={(e) => handleAnchorClick(e, 'how-it-works')}>How It Works</a></li>
        <li><a href="#feed" onClick={(e) => handleAnchorClick(e, 'feed')}>Clipo Feed</a></li>
        <li><a href="#pricing" onClick={(e) => handleAnchorClick(e, 'pricing')}>Pricing</a></li>
      </ul>

      <div className="nav-end">
        <a href="#" className="nav-signin" onClick={(e) => e.preventDefault()}>Sign In</a>
        <a href="#" className="nav-cta-btn" onClick={(e) => e.preventDefault()}>
          <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
            <path d="M7 1v8m0 0L4.5 6.5M7 9l2.5-2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M2 11v.5A1.5 1.5 0 003.5 13h7a1.5 1.5 0 001.5-1.5V11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
          Get Clipo
        </a>
      </div>
    </nav>
  );
};
