import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import Split from './common/Split';
import { PROJECTS, PROJECTS_INTRO, PROJECT_TABS, PROJECT_CTA } from '../data/content';

export default function ProjectsSection() {
  const [tab, setTab] = useState(PROJECT_TABS[0]);
  const body = useRef();
  const first = useRef(true);

  const list = PROJECTS.filter((p) => tab === PROJECT_TABS[0] || p.category === tab);
  const featured = list.find((p) => p.featured) || list[0];
  const rest = list.filter((p) => p.id !== featured?.id);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(body.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });
  }, [tab]);

  return (
    <section id="projects" className="sec coal">
      <div className="wrap">
        <div className="sup-head" style={{ marginBottom: 0 }}>
          <Split text={PROJECTS_INTRO.title} className="display h2" />
          <p className="lede">{PROJECTS_INTRO.text}</p>
        </div>

        <div className="tabs" role="tablist">
          {PROJECT_TABS.map((t) => <button key={t} role="tab" aria-selected={tab === t} className={`tab${tab === t ? ' on' : ''}`} onClick={() => setTab(t)}>{t}</button>)}
        </div>

        <div ref={body}>
          {featured && (
            <article className="feat">
              <div className={`feat-img${featured.logo ? ' logo-fit' : ''}`}>
                <img src={featured.image} alt={featured.title} loading="lazy" />
                <div className="feat-badge">{PROJECT_CTA.badge}</div>
              </div>
              <div className="feat-body">
                <div className="client">{featured.client}</div>
                <h3 className="display">{featured.title}</h3>
                <p>{featured.desc}</p>
                {featured.metrics && <div className="metrics">{featured.metrics.map((m) => <span key={m}>{m}</span>)}</div>}
                <div><a href="#contact" className="btn btn-solid">{PROJECT_CTA.featured}<ArrowRight size={18} /></a></div>
              </div>
            </article>
          )}
          <div className="pgrid">
            {rest.map((p) => (
              <article className="pj" key={p.id}>
                <div className={`pj-img${p.logo ? ' logo-fit' : ''}`}><img src={p.image} alt={p.title} loading="lazy" /></div>
                <div className="client">{p.client}</div>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
                <div><a href="#contact" className="link">{PROJECT_CTA.regular}<ArrowRight size={16} /></a></div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
