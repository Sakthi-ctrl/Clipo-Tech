import React, { useEffect } from 'react';
import arunImg from '../assets/arun_kumar.png';
import rameshImg from '../assets/ramesh_babu.png';
import priyaImg from '../assets/priya_nair.png';

export const Testimonials: React.FC = () => {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('vis');
        }
      });
    }, { threshold: 0.12 });

    const elements = document.querySelectorAll('.testimonials-section .reveal');
    elements.forEach(el => io.observe(el));

    return () => {
      elements.forEach(el => io.unobserve(el));
    };
  }, []);

  const testimonials = [
    {
      name: 'Arun Kumar',
      role: 'Professional Player',
      quote: 'Clipo has completely changed how I review my matches. The instant clips help me improve 10x faster.',
      image: arunImg
    },
    {
      name: 'Ramesh Babu',
      role: 'Chief Coach',
      quote: 'As a coach, Clipo helps me give accurate feedback and track player improvement through video.',
      image: rameshImg
    },
    {
      name: 'Priya Nair',
      role: 'Academy Director',
      quote: 'Managing academy sessions is so much easier now. Everything is organized in one place.',
      image: priyaImg
    }
  ];

  return (
    <section className="section testimonials-section" id="testimonials" style={{ background: '#FFFFFF', borderBottom: '1px solid rgba(0,0,0,0.04)' }}>
      <div className="section-header">
        <span className="eyebrow-pill reveal">Testimonials</span>
        <h2 className="reveal">Trusted by Players &amp; Coaches</h2>
        <p className="reveal">See how the badminton community is leveraging Clipo to improve their game.</p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((t) => (
          <div key={t.name} className="testimonial-card reveal">
            <div className="testimonial-card-body">
              {/* Person info row at top */}
              <div className="testimonial-person-row">
                <img
                  src={t.image}
                  alt={t.name}
                  className="testimonial-avatar"
                />
                <div className="testimonial-person-info">
                  <h4 className="testimonial-name">{t.name}</h4>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>

              {/* Double Quote icon */}
              <span className="quote-mark">"</span>
              <p className="testimonial-quote">{t.quote}</p>

              <div className="testimonial-meta">
                {/* Star Rating */}
                <div className="testimonial-rating">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="14" height="14" fill="#FBBF24" viewBox="0 0 20 20" style={{ marginRight: '2px' }}>
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span style={{ fontSize: '11px', color: 'var(--muted-light)', marginLeft: '6px', fontWeight: 600 }}>5.0</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
