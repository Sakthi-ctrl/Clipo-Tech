import React from 'react';

export const TrustBar: React.FC = () => {
  return (
    <div className="trust-bar">
      <span className="trust-lbl">Built for</span>
      <div className="trust-items">
        <div className="trust-item">
          <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
            <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4" />
            <path d="M5 8l2 2 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Secure Cloud Recording
        </div>
        <div className="trust-item">
          <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
            <rect x="1" y="3" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
            <path d="M13 7l3-1.5v5L13 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Live Viewfinder
        </div>
        <div className="trust-item">
          <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
            <path d="M8 1l1.8 5.4H15L10.6 9.6l1.8 5.4L8 12l-4.4 3 1.8-5.4L1 6.4h5.2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
          Pro Member Access
        </div>
        <div className="trust-item">
          <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
            <path d="M8 2C5.3 2 3 4 3 7c0 3.5 5 9 5 9s5-5.5 5-9c0-3-2.3-5-5-5z" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="8" cy="7" r="1.8" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          Badminton-first Design
        </div>
      </div>
    </div>
  );
};
