import React, { Suspense, lazy, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SuppliersSection from './components/SuppliersSection';
import ProjectsSection from './components/ProjectsSection';
import ClientTestimonialsSection from './components/ClientTestimonialsSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import ContactSection from './components/ContactSection';
import FooterComponent from './components/FooterComponent';

gsap.registerPlugin(ScrollTrigger);
const ProductsSection = lazy(() => import('./components/ProductsSection'));

export default function App() {
  // Restrained, one-time reveals: heading words rise through a mask, photos wipe open.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const t = setTimeout(() => {
        gsap.utils.toArray('[data-split]').forEach((el) => {
          gsap.from(el.querySelectorAll('.wi'), { yPercent: 115, duration: 0.9, ease: 'power3.out', stagger: 0.05, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
        });
        gsap.utils.toArray('[data-wipe]').forEach((el) => {
          gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
          const img = el.querySelector('img');
          if (img) gsap.fromTo(img, { yPercent: -6, scale: 1.08 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
        });
        ScrollTrigger.refresh();
      }, 60);
      return () => clearTimeout(t);
    });
    return () => mm.revert();
  }, []);

  return (
    <div className="site">
      <Helmet>
        <title>M.R.S Enterprises | Premium Industrial Solutions</title>
        <meta name="description" content="Leading industrial importer and government contractor in Pakistan. Supply electrical components, mechanical parts, lifting equipment from global manufacturers." />
      </Helmet>
      <a href="#main" className="skip">Skip to content</a>
      <Navbar />
      <main id="main">
        <HeroSection />
        <AboutSection />
        <Suspense fallback={<section id="products" className="sec dark" style={{ minHeight: '100svh' }} />}>
          <ProductsSection />
        </Suspense>
        <SuppliersSection />
        <ProjectsSection />
        <ClientTestimonialsSection />
        <WhyChooseUsSection />
        <ContactSection />
      </main>
      <FooterComponent />
    </div>
  );
}
