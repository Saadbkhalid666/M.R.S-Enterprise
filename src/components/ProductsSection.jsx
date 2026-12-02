import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import Split from './common/Split';
import { PRODUCTS, PRODUCTS_INTRO, PRODUCT_CTA } from '../data/content';
import { hasWebGL, useDesktop, useReducedMotion } from '../hooks/useEnv';
import { plateau } from '../three/scroll';

gsap.registerPlugin(ScrollTrigger);
const ServicesStage = lazy(() => import('../three/ServicesStage'));
const N = PRODUCTS.length;
const pad = (n) => String(n).padStart(2, '0');

export default function ProductsSection() {
  const desktop = useDesktop();
  const reduced = useReducedMotion();
  const theatre = desktop && !reduced && hasWebGL();

  const wrap = useRef();
  const progress = useRef(0);
  const texts = useRef([]);
  const prev = useRef(0);
  const [idx, setIdx] = useState(0);
  const [live, setLive] = useState(false);

  const goto = useCallback((i) => {
    if (theatre && wrap.current) {
      const top = wrap.current.getBoundingClientRect().top + window.scrollY + (i / (N - 1)) * (wrap.current.offsetHeight - window.innerHeight);
      window.scrollTo({ top, behavior: 'smooth' });
    } else {
      document.getElementById(`svc-${i}`)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  }, [theatre, reduced]);

  useEffect(() => {
    const on = (e) => goto(e.detail);
    window.addEventListener('mrs:goto', on);
    return () => window.removeEventListener('mrs:goto', on);
  }, [goto]);

  useEffect(() => {
    if (!theatre) return;
    const main = ScrollTrigger.create({
      trigger: wrap.current, start: 'top top', end: 'bottom bottom',
      onUpdate: (self) => {
        progress.current = self.progress;
        const i = Math.round(plateau(self.progress * (N - 1), N));
        setIdx((p) => (p === i ? p : i));
      },
    });
    const vis = ScrollTrigger.create({ trigger: wrap.current, start: 'top bottom', end: 'bottom top', onToggle: (s) => setLive(s.isActive) });
    return () => { main.kill(); vis.kill(); };
  }, [theatre]);

  useEffect(() => {
    if (!theatre) return;
    const dir = Math.sign(idx - prev.current) || 1;
    prev.current = idx;
    texts.current.forEach((el, i) => {
      if (!el) return;
      if (i === idx) {
        el.classList.add('on');
        gsap.killTweensOf([el, ...el.children]);
        gsap.set(el, { opacity: 1 });
        gsap.fromTo(el.children, { y: dir * 46, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.08, delay: 0.1 });
      } else if (el.classList.contains('on')) {
        el.classList.remove('on');
        gsap.killTweensOf(el);
        gsap.to(el, { opacity: 0, duration: 0.25 });
      }
    });
  }, [idx, theatre]);

  return (
    <section id="products" className="dark">
      <div className="wrap p-intro" style={{ paddingTop: 'clamp(80px, 11vw, 150px)' }}>
        <div>
          <Split text={PRODUCTS_INTRO.title} className="display h2" />
          {theatre && <div className="hint"><i />Scroll to browse the categories</div>}
        </div>
        <p className="lede">{PRODUCTS_INTRO.text}</p>
      </div>

      {theatre ? (
        <div ref={wrap} className="theatre" style={{ height: `${N * 100}vh` }}>
          <div className="t-sticky">
            <div className="t-left">
              {PRODUCTS.map((p, i) => (
                <article key={p.title} className="svc" ref={(el) => (texts.current[i] = el)} aria-hidden={i !== idx}>
                  <div className="svc-id"><b>{pad(i + 1)}</b><i /><span>of {pad(N)}</span></div>
                  <h3 className="display">{p.title}</h3>
                  <p>{p.desc}</p>
                  <div><a href="#contact" className="btn btn-line" tabIndex={i === idx ? 0 : -1}>{PRODUCT_CTA}<ArrowRight size={18} /></a></div>
                </article>
              ))}
            </div>
            <div className="t-right">
              <Suspense fallback={null}><ServicesStage target={progress} active={live} /></Suspense>
              <div className="rail" role="tablist" aria-label="Product categories">
                {PRODUCTS.map((p, i) => (
                  <button key={p.title} role="tab" aria-selected={i === idx} aria-label={p.title} className={i === idx ? 'on' : ''} onClick={() => goto(i)}><i /></button>
                ))}
              </div>
              <div className="t-count"><b>{pad(idx + 1)}</b> / {pad(N)}</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="wrap svc-list" style={{ paddingBottom: 'clamp(60px, 9vw, 120px)' }}>
          {PRODUCTS.map((p, i) => (
            <article className="svc-row" id={`svc-${i}`} key={p.title}>
              <div className="svc-img"><img src={p.image} alt={`${p.title} from M.R.S Enterprises`} loading="lazy" /></div>
              <div>
                <div className="svc-id"><b>{pad(i + 1)}</b><i /><span>of {pad(N)}</span></div>
                <h3 className="display">{p.title}</h3>
                <p>{p.desc}</p>
                <a href="#contact" className="btn btn-line">{PRODUCT_CTA}<ArrowRight size={18} /></a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
