import React, { useState, useEffect } from 'react';

interface PhoneMockupProps {
  onCapture: () => void;
  clipsCount: number;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({ onCapture, clipsCount }) => {
  const [centiseconds, setCentiseconds] = useState(2413); // Starts at 24.13s
  const [isSaving, setIsSaving] = useState(false);
  const [lastSavedTime, setLastSavedTime] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCentiseconds((prev) => (prev >= 359900 ? 0 : prev + 1)); // reset after 1 hour
    }, 10);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (cs: number) => {
    const totalSeconds = Math.floor(cs / 100);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const hundredths = cs % 100;

    const pad = (num: number) => num.toString().padStart(2, '0');
    return `⏺ ${pad(minutes)}:${pad(seconds)}.${pad(hundredths)}`;
  };

  const handleClipoClick = () => {
    if (isSaving) return;
    setIsSaving(true);
    
    // Trigger capture callback
    onCapture();

    // Visual feedback in mockup
    const currentFormatted = formatTime(centiseconds).replace('⏺ ', '');
    setLastSavedTime(currentFormatted);

    setTimeout(() => {
      setIsSaving(false);
    }, 1500);
  };

  return (
    <div className="hero-visual">
      <div className="phone-wrap">
        <div className="phone-shadow"></div>

        <div className="phone-frame">
          <div className="phone-screen">
            {/* App bar */}
            <div className="app-bar">
              <span className="app-bar-title">Record</span>
              <span className="app-pro">✓ PRO MEMBER</span>
            </div>

            {/* Camera viewfinder */}
            <div className={`app-viewfinder ${isSaving ? 'saving-flash' : ''}`} style={{ transition: 'border-color 0.3s' }}>
              <div className="vf-corners">
                <span className="vf-tl"></span>
                <span className="vf-tr"></span>
                <span className="vf-bl"></span>
                <span className="vf-br"></span>
              </div>
              <div className="vf-rec-badge">
                <div className="vf-dot"></div>
                <span className="vf-rec-text">LIVE REC</span>
              </div>
              <div className="vf-name">Sakthi</div>
              <div className="vf-mode">PUBLIC MODE</div>
              
              {/* Saving status overlay */}
              {isSaving ? (
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(5, 150, 105, 0.85)',
                  color: 'white',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: '11px',
                  fontWeight: 800,
                  letterSpacing: '0.05em',
                  zIndex: 10,
                  borderRadius: '14px',
                  animation: 'pulse-saving 0.5s infinite alternate'
                }}>
                  <span>SAVED CLIP!</span>
                  <span style={{ fontSize: '7px', opacity: 0.8, marginTop: '2px' }}>{lastSavedTime}</span>
                </div>
              ) : null}

              <div className="vf-timer">{formatTime(centiseconds)}</div>
            </div>

            {/* Controls */}
            <div className="app-controls">
              <div className="clipo-btn-sim" onClick={handleClipoClick}>
                <span className="clipo-btn-text">
                  {isSaving ? 'SAVING...' : 'CLIPO (30s)'}
                </span>
              </div>
              <div className="stop-btn-sim" onClick={() => setCentiseconds(0)}>
                <div className="stop-sq"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating badges */}
        <div className="float-card float-card-1">
          <div className="fc-icon">
            <svg width="18" height="18" fill="none" viewBox="0 0 18 18">
              <path d="M9 2a5.5 5.5 0 100 11A5.5 5.5 0 009 2zM4 14.5A8 8 0 0114 14.5" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </div>
          <div>
            <div className="fc-lbl">Session saved</div>
            <div className="fc-val">{isSaving ? 'Saving clip...' : 'Clip uploaded ✓'}</div>
          </div>
        </div>

        <div className="float-card float-card-2">
          <div>
            <div className="fc2-lbl">Clips Saved</div>
            <div className="fc2-val">{clipsCount}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
