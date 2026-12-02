import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, CheckCircle, ShieldCheck, Building, Award } from 'lucide-react';
import { HERO } from '../data/content';
import { hasWebGL, useInViewFlag, useReducedMotion } from '../hooks/useEnv';
import poster from '../assets/images/hero-bg.webp';

const HeroScene = lazy(() => import('../three/HeroScene'));
const ICONS = [CheckCircle, ShieldCheck, Building, Award];

export default function HeroSection() {
  const root = useRef(), box = useRef();
  const reduced = useReducedMotion();
  const live = useInViewFlag(box);
  const [gl, setGl] = useState(false);

  useEffect(() => {
    setGl(hasWebGL());
    if (reduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15, defaults: { ease: 'power3.out' } });
      tl.from('.hero h1 .wi', { yPercent: 115, duration: 1, stagger: 0.08 })
        .from('.hero .lede, .hero-cta, .badges', { opacity: 0, y: 24, duration: 0.8, stagger: 0.12 }, '-=0.5')
        .from('.hero-canvas-box', { opacity: 0, scale: 0.94, duration: 1.4 }, 0.1);
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });

  return (
    <section id="home" className="hero" ref={root}>
      <div className="hero-poster" style={{ backgroundImage: `url(${poster})` }} aria-hidden="true" />
      <div className="hero-canvas-box" ref={box} aria-hidden="true">
        {gl && <Suspense fallback={null}><HeroScene active={live} reduced={reduced} /></Suspense>}
      </div>
      <div className="wrap hero-body">
        <h1 className="display" aria-label={HERO.headline}>
          {HERO.headline.split(' ').map((w, i) => <span className="w" key={i} aria-hidden="true"><span className="wi">{w}</span>{' '}</span>)}
        </h1>
        <p className="lede">{HERO.text}</p>
        <div className="hero-cta">
          <button className="btn btn-solid" onClick={() => go('products')}>Explore Our Products</button>
          <button className="btn btn-line" onClick={() => go('contact')}>Request Quotation</button>
        </div>
        <div className="badges">
          {HERO.badges.map((b, i) => { const I = ICONS[i]; return <div className="badge" key={b}><I size={18} />{b}</div>; })}
        </div>
      </div>
      <div className="scrollcue" aria-hidden="true"><i /><ArrowDown size={14} /></div>
    </section>
  );
}
