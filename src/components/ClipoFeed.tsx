import React from 'react';

export interface Clip {
  id: string;
  name: string;
  duration: string;
  ago: string;
  avatar: string;
  likesCount: number;
  liked: boolean;
  isNew?: boolean; // For triggering highlight animations
}

interface ClipoFeedProps {
  clips: Clip[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onLikeToggle: (id: string) => void;
  onDeleteClip: (id: string) => void;
}

export const ClipoFeed: React.FC<ClipoFeedProps> = ({
  clips,
  searchQuery,
  onLikeToggle,
  onDeleteClip,
  onSearchChange
}) => {
  // Filter clips based on search query
  const filteredClips = clips.filter((clip) =>
    clip.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="section feed-section" id="feed">
      <div className="feed-layout">
        <div className="feed-content">
          <span className="eyebrow">Clipo Feed</span>
          <h2>Your Clips.<br />Your Community.</h2>
          <p>
            The Clipo Feed is where badminton moments go public. Browse your
            sessions, review footage, and build a highlight library — all in one
            clean, scroll-friendly interface.
          </p>

          <div className="feed-checklist">
            <div className="feed-check">
              <div className="check-dot"></div> Public and private session modes per recording
            </div>
            <div className="feed-check">
              <div className="check-dot"></div> Like, download, and delete clips from the feed
            </div>
            <div className="feed-check">
              <div className="check-dot"></div> Search clips by session name instantly
            </div>
            <div className="feed-check">
              <div className="check-dot"></div> Timestamped entries with player info
            </div>
            <div className="feed-check">
              <div className="check-dot"></div> Fullscreen playback mode for review
            </div>
            <div className="feed-check">
              <div className="check-dot"></div> Individual and team clip visibility controls
            </div>
          </div>
        </div>

        {/* Simulated Feed UI Card */}
        <div className="feed-ui" style={{ minHeight: '380px', display: 'flex', flexDirection: 'column' }}>
          <div className="feed-ui-hd">
            <div className="feed-ui-title">Clipo Feed</div>
            <div className="feed-search-mock">
              <svg width="10" height="10" fill="none" viewBox="0 0 10 10">
                <circle cx="4" cy="4" r="3" stroke="currentColor" strokeWidth="1.2" />
                <path d="M7 7l2 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <input
                type="text"
                placeholder="Search clips..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '11px',
                  color: 'var(--ink)',
                  width: '120px'
                }}
              />
            </div>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', maxHeight: '420px' }}>
            {filteredClips.length > 0 ? (
              filteredClips.map((clip) => (
                <div
                  key={clip.id}
                  className="clip-row"
                  style={{
                    animation: clip.isNew ? 'slide-in-right 0.4s ease forwards' : 'none',
                    backgroundColor: clip.isNew ? '#ECFDF5' : 'transparent',
                    transition: 'background-color 1s ease'
                  }}
                >
                  <div className="clip-thumb">
                    <div className="clip-play">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M4 2.5l6 3.5-6 3.5z" fill="var(--royal)" />
                      </svg>
                    </div>
                    <div className="clip-dur">{clip.duration}</div>
                  </div>
                  <div className="clip-meta">
                    <div className="clip-meta-row">
                      <div className="clip-av">{clip.avatar}</div>
                      <span className="clip-nm">{clip.name}</span>
                      <span className="clip-ago">{clip.ago}</span>
                    </div>
                    <div className="clip-acts">
                      <div
                        className="clip-act"
                        onClick={() => onLikeToggle(clip.id)}
                        style={{
                          backgroundColor: clip.liked ? 'var(--royal-light)' : 'transparent',
                          borderColor: clip.liked ? 'var(--royal)' : 'rgba(0,0,0,0.1)',
                          color: clip.liked ? 'var(--royal)' : 'var(--muted)'
                        }}
                      >
                        👍 {clip.liked ? 'Liked' : 'Like'} ({clip.likesCount})
                      </div>
                      <div
                        className="clip-act"
                        onClick={() => {
                          const link = document.createElement('a');
                          link.href = '#';
                          link.click();
                          alert(`Downloading ${clip.name} as clip_${clip.id}.mp4`);
                        }}
                      >
                        ⬇ Download
                      </div>
                      <div
                        className="clip-act clip-act-del"
                        onClick={() => onDeleteClip(clip.id)}
                      >
                        🗑 Delete
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div
                style={{
                  padding: '40px 20px',
                  textAlign: 'center',
                  color: 'var(--muted)',
                  fontSize: '13px',
                  fontFamily: 'Inter, sans-serif'
                }}
              >
                No clips found. Try another search or save a new clip from the viewfinder!
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
