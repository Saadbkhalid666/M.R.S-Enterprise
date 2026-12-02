import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import BackToTopButton from './common/BackToTopButton';
import { CONTACT, FOOTER as F } from '../data/content';

export default function FooterComponent() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <a href="#home" className="brand">M.R.S <b>Enterprises</b></a>
            <p>{F.blurb}</p>
            <div className="f-line"><MapPin size={17} />{F.location}</div>
            <div className="f-line"><Phone size={17} /><a href={CONTACT.phone.href}>{CONTACT.phone.text}</a></div>
            <div className="f-line"><Mail size={17} /><a href={CONTACT.email.href}>{CONTACT.email.text}</a></div>
          </div>
          <div>
            <h4>{F.productsTitle}</h4>
            <ul>{F.products.map((p, i) => <li key={p}><a href="#products" onClick={(e) => { if (i < 5) { e.preventDefault(); window.dispatchEvent(new CustomEvent('mrs:goto', { detail: i })); } }}>{p}</a></li>)}</ul>
          </div>
          <div>
            <h4>{F.companyTitle}</h4>
            <ul>{F.links.map((l) => <li key={l.name}><a href={l.href}>{l.name}</a></li>)}</ul>
          </div>
        </div>
        <div className="f-word" aria-hidden="true">M.R.S</div>
        <div className="f-bar">
          <span>&copy; {new Date().getFullYear()} M.R.S Enterprises. All rights reserved.</span>
          <span>{F.credit.prefix} <a href={F.credit.href} target="_blank" rel="noopener noreferrer">{F.credit.name}</a></span>
        </div>
      </div>
      <BackToTopButton />
    </footer>
  );
}
