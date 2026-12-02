import React, { useEffect, useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { NAV_SERVICES, PRODUCTS } from '../data/content';

const SECTION_TO_NAV = { home: 'home', about: 'about', products: 'products', projects: 'projects', contact: 'contact' };

const goto = (e, i, close) => {
  if (i >= PRODUCTS.length) { close?.(); return; }
  e.preventDefault();
  close?.();
  window.dispatchEvent(new CustomEvent('mrs:goto', { detail: i }));
};

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    const ids = Object.keys(SECTION_TO_NAV);
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActive(SECTION_TO_NAV[e.target.id]); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    const t = setTimeout(() => ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); }), 800);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  const close = () => setOpen(false);
  const cls = (id) => `nl${active === id ? ' on' : ''}`;

  return (
    <>
      <nav className={`nav${solid ? ' solid' : ''}`} aria-label="Primary">
        <div className="wrap nav-in">
          <a href="#home" className="brand">M.R.S <b>Enterprises</b></a>
          <div className="nav-links">
            <a href="#home" className={cls('home')}>Home</a>
            <a href="#about" className={cls('about')}>About</a>
            <div className="dd">
              <a href="#products" className={cls('products')}>Services <ChevronDown size={15} /></a>
              <div className="dd-panel">
                <div className="dd-box">
                  {NAV_SERVICES.map((s, i) => <a key={s} href="#products" onClick={(e) => goto(e, i)}>{s}</a>)}
                </div>
              </div>
            </div>
            <a href="#projects" className={cls('projects')}>Projects</a>
            <a href="#contact" className={cls('contact')}>Contact</a>
          </div>
          <button className="burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      <div className={`mm${open ? ' open' : ''}`} aria-hidden={!open}>
        <a href="#home" onClick={close}>Home</a>
        <a href="#about" onClick={close}>About</a>
        <a href="#products" onClick={close}>Services</a>
        <div className="sub">
          {NAV_SERVICES.slice(0, 5).map((s, i) => <a key={s} href="#products" onClick={(e) => goto(e, i, close)}>{s}</a>)}
          <a className="all" href="#products" onClick={close}>View All Services &rarr;</a>
        </div>
        <a href="#projects" onClick={close}>Projects</a>
        <a href="#contact" onClick={close}>Contact</a>
      </div>
    </>
  );
}
