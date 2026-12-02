import React from 'react';
import { Link, ShieldCheck, TrendingDown, Truck, Users, Package, Zap, Award, Check, X } from 'lucide-react';
import Split from './common/Split';
import { WHY } from '../data/content';

const ICONS = [Link, ShieldCheck, TrendingDown, Truck, Users, Package, Zap, Award];

export default function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="sec dark">
      <div className="wrap">
        <div className="why-head">
          <Split text={WHY.title} className="display h2" />
          <p className="lede">{WHY.text}</p>
        </div>

        <div className="adv">
          {WHY.advantages.map((a, i) => { const I = ICONS[i]; return (
            <div className="ad" key={a.title}><I size={26} /><div><h4>{a.title}</h4><p>{a.desc}</p></div></div>
          ); })}
        </div>

        <div className="cmp">
          <h3 className="display">{WHY.compareTitle}</h3>
          <div className="cmp-scroll">
            <table>
              <thead><tr><th>{WHY.compareHead[0]}</th><th className="us">{WHY.compareHead[1]}</th><th>{WHY.compareHead[2]}</th></tr></thead>
              <tbody>
                {WHY.comparison.map((r) => (
                  <tr key={r.feature}>
                    <td>{r.feature}</td>
                    <td className="us">{r.mrs === true ? <Check className="yes" size={20} aria-label="Yes" /> : r.mrs}</td>
                    <td>{r.comp === false ? <X className="no" size={20} aria-label="No" /> : r.comp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
