import React from 'react';
import { Link, ShieldCheck, Truck } from 'lucide-react';
import Split from './common/Split';
import { SUPPLIERS } from '../data/content';

const ICONS = [Link, ShieldCheck, Truck];

export default function SuppliersSection() {
  return (
    <section id="suppliers" className="sec light">
      <div className="wrap">
        <div className="sup-head">
          <Split text={SUPPLIERS.title} className="display h2" />
          <p className="lede" style={{ color: '#34383d' }}>{SUPPLIERS.text}</p>
        </div>

        <div className="logos">
          {SUPPLIERS.brands.map((b) => (
            <div className="logo" key={b.name}>
              <div className="logo-img"><img src={b.logo} alt={`${b.name} logo`} loading="lazy" /></div>
              <div><b>{b.name}</b><span>{b.desc}</span></div>
            </div>
          ))}
        </div>

        <div className="net">
          <h3 className="display">{SUPPLIERS.networkTitle}</h3>
          <div className="countries">
            {SUPPLIERS.countries.map((c) => <div className="country" key={c.name}><b>{c.name}</b><span>{c.desc}</span></div>)}
          </div>
        </div>

        <div className="benefits">
          {SUPPLIERS.benefits.map((b, i) => { const I = ICONS[i]; return (
            <div className="benefit" key={b.title}><I size={26} style={{ color: 'var(--brass-d)', marginBottom: 16 }} /><h4>{b.title}</h4><p>{b.desc}</p></div>
          ); })}
        </div>
      </div>
    </section>
  );
}
