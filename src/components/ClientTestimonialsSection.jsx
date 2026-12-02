import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import Split from './common/Split';
import { CLIENTS, TESTIMONIALS, TESTIMONIALS_INTRO } from '../data/content';
import { useReducedMotion } from '../hooks/useEnv';

const initials = (n) => n.replace(/^(Engr\.|Dr\.)\s*/, '').split(' ').map((w) => w[0]).slice(0, 2).join('');

export default function ClientTestimonialsSection() {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const reduced = useReducedMotion();
  const box = useRef();
  const first = useRef(true);
  const t = TESTIMONIALS[i];

  const next = useCallback(() => setI((p) => (p + 1) % TESTIMONIALS.length), []);
  const prev = () => setI((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  useEffect(() => {
    if (hold || reduced) return;
    const id = setInterval(next, 6500);
    return () => clearInterval(id);
  }, [hold, reduced, next]);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (reduced) return;
    gsap.fromTo(box.current, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' });
  }, [i, reduced]);

  return (
    <section id="testimonials" className="sec light">
      <div className="wrap">
        <div className="sup-head" style={{ marginBottom: 0 }}>
          <Split text={TESTIMONIALS_INTRO.title} className="display h2" />
          <p className="lede" style={{ color: '#34383d' }}>{TESTIMONIALS_INTRO.text}</p>
        </div>

        <div className="clients" aria-label="Clients">{CLIENTS.map((c) => <span key={c}>{c}</span>)}</div>

        <div className="quote" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <div className="q-ctrl">
            <button className="q-btn" onClick={prev} aria-label="Previous testimonial"><ChevronLeft size={22} /></button>
            <button className="q-btn" onClick={next} aria-label="Next testimonial"><ChevronRight size={22} /></button>
          </div>
          <div aria-live="polite">
            <div ref={box}>
              <div className="stars" aria-hidden="true">{[0, 1, 2, 3, 4].map((s) => <Star key={s} size={18} fill="currentColor" />)}</div>
              <blockquote className="q-text" style={{ margin: 0 }}>“{t.quote}”</blockquote>
              <div className="q-who">
                <div className="avatar" aria-hidden="true">{initials(t.name)}</div>
                <div><b>{t.name}</b><span>{t.title}</span></div>
              </div>
            </div>
            <div className="dots">
              {TESTIMONIALS.map((x, k) => <button key={x.name} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Go to testimonial ${k + 1}`} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
