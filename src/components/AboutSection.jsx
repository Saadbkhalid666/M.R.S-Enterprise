import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle, ShieldCheck, Building, Award } from 'lucide-react';
import Split from './common/Split';
import { ABOUT } from '../data/content';

const ICONS = [CheckCircle, ShieldCheck, Building, Award];
gsap.registerPlugin(ScrollTrigger);

function Counter({ to, suffix }) {
  const ref = useRef();
  useEffect(() => {
    const el = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = to + suffix; return; }
    const o = { v: 0 };
    const st = ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: to, duration: 2.2, ease: 'power3.out', onUpdate: () => { el.textContent = Math.floor(o.v) + suffix; } }) });
    return () => st.kill();
  }, [to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export default function AboutSection() {
  return (
    <section id="about" className="sec light">
      <div className="wrap">
        <div className="about-top">
          <Split text={ABOUT.title} className="display h2" />
          <p className="lede">{ABOUT.p1}</p>
        </div>
        <div className="photo" data-wipe><img src={ABOUT.image} alt={ABOUT.imageAlt} loading="lazy" /></div>

        <h3 className="jtitle">{ABOUT.journeyTitle}</h3>
        <div className="journey">
          {ABOUT.journey.map((j) => <div className="jr" key={j.year}><b>{j.year}</b><span>{j.text}</span></div>)}
        </div>

        <div className="mission">
          <h3>{ABOUT.missionTitle}</h3>
          <blockquote>“{ABOUT.mission}”</blockquote>
        </div>

        <div className="about-cols">
          <p className="lede">{ABOUT.p2}</p>
          <div>
            <h3 className="jtitle" style={{ marginTop: 0 }}>{ABOUT.credentialsTitle}</h3>
            <div className="creds" style={{ gridTemplateColumns: '1fr' }}>
              {ABOUT.credentials.map((c, i) => { const I = ICONS[i]; return (
                <div className="cred" key={c.label}><I size={22} /><div><b>{c.label}</b><span>{c.desc}</span></div></div>
              ); })}
            </div>
          </div>
        </div>

        <div className="stats">
          {ABOUT.stats.map((s) => <div className="stat" key={s.label}><b><Counter to={s.value} suffix={s.suffix} /></b><span>{s.label}</span></div>)}
        </div>
      </div>
    </section>
  );
}
