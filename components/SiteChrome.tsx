'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AirVent, ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { BUSINESS, generalWhatsappMessage, whatsappUrl } from '@/lib/business';

export function BrandMark() {
  return <Link href="/" className="brand" aria-label="Qatar A/C Repair Service home"><img className="brand-logo" src="/images/qatarac/logo.jpeg" alt="" /><span><strong>QATAR A/C</strong><small>REPAIR SERVICE</small></span></Link>;
}

export function AnnouncementBar() {
  return <div className="announcement"><span className="status-dot" /> <span>24/7 AC Repair Service Across Qatar — Call Us Anytime!</span><a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a></div>;
}

declare global { interface Window { google?: { translate?: { TranslateElement: new (options: Record<string, unknown>, elementId: string) => unknown } }; googleTranslateElementInit?: () => void } }

export function LanguageSwitcher() {
  useEffect(() => {
    const saved = localStorage.getItem('qatarac-language') || 'ar';
    document.cookie = `googtrans=/en/${saved};path=/;max-age=31536000;SameSite=Lax`;
    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) new window.google.translate.TranslateElement({ pageLanguage: 'en', includedLanguages: 'ar,en', autoDisplay: false }, 'google_translate_element');
      const select = document.querySelector<HTMLSelectElement>('.goog-te-combo');
      if (select && saved !== 'en') { select.value = saved; select.dispatchEvent(new Event('change')); }
    };
    if (!document.querySelector('script[data-google-translate]')) { const script = document.createElement('script'); script.dataset.googleTranslate = 'true'; script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'; script.async = true; document.head.appendChild(script); }
    else window.googleTranslateElementInit();
  }, []);
  return <div className="language-switcher" aria-label="Language"><span>اللغة / Language</span><div id="google_translate_element"/><select aria-label="Choose language" defaultValue="ar" onChange={(event) => { const lang = event.target.value; localStorage.setItem('qatarac-language', lang); document.cookie = `googtrans=/en/${lang};path=/;max-age=31536000;SameSite=Lax`; location.reload(); }}><option value="ar">العربية</option><option value="en">English</option></select></div>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  return <><AnnouncementBar /><header className="site-header"><div className="container nav-inner"><BrandMark /><LanguageSwitcher /><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button><nav className={`main-nav ${open ? 'nav-open' : ''}`} aria-label="Main navigation"><Link onClick={() => setOpen(false)} href="/">Home</Link><Link onClick={() => setOpen(false)} href="/about">About Us</Link><Link onClick={() => setOpen(false)} href="/services">Our Services</Link><Link onClick={() => setOpen(false)} href="/services/ac-repair">AC Repair</Link><Link onClick={() => setOpen(false)} href="/services/ac-maintenance">AC Maintenance</Link><Link onClick={() => setOpen(false)} href="/contact">Contact Us</Link><Link onClick={() => setOpen(false)} className="button button-primary nav-cta" href="/book-service">Book a Service <ArrowUpRight size={16} /></Link></nav></div></header></>;
}

export function Footer() {
  return <footer className="site-footer"><div className="container footer-grid"><div><BrandMark /><p className="footer-copy">Keeping Qatar Cool, 24 Hours a Day. AC repair, cleaning and maintenance support across Qatar.</p><span className="footer-open"><span className="status-dot" /> Open 24 hours · 7 days a week</span></div><div><h3>Explore</h3><Link href="/services">Our Services</Link><Link href="/about">About Us</Link><Link href="/faq">FAQs</Link><Link href="/contact">Contact Us</Link></div><div><h3>Contact</h3><a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a><a href={whatsappUrl()}>WhatsApp our team</a><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a><span>Service coverage: {BUSINESS.coverage}</span></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Qatar A/C Repair Service</span><span>Residential & commercial AC services across Qatar</span></div></footer>;
}

export function ContactActions({ message = generalWhatsappMessage, compact = false }: { message?: string; compact?: boolean }) {
  return <div className={`contact-actions ${compact ? 'actions-compact' : ''}`}><a className="button button-primary" href={BUSINESS.phoneHref}><Phone size={17} /> Call Now</a><a className="button button-whatsapp" href={whatsappUrl(message)} target="_blank" rel="noreferrer">WhatsApp Us <ArrowUpRight size={16} /></a></div>;
}

export function FloatingActions() {
  return <><a className="floating-wa" href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"><span className="wa-glyph">W</span></a><div className="mobile-action-bar"><a href={BUSINESS.phoneHref}><Phone size={17} /> CALL</a><a href={whatsappUrl()} target="_blank" rel="noreferrer"><span className="wa-glyph">W</span> WHATSAPP</a><Link href="/book-service"><ArrowUpRight size={17} /> BOOK SERVICE</Link></div></>;
}

export function ServiceCard({ title, description, href, image, imageAlt, message }: { title: string; description: string; href: string; image: string; imageAlt: string; message: string }) {
  return <article className="service-card"><Link href={href} className="service-image" aria-label={`Learn about ${title}`}><img src={image} alt={imageAlt} loading="lazy" /><span className="image-arrow"><ArrowUpRight size={19} /></span></Link><div className="service-card-content"><Link href={href} className="service-title">{title}</Link><p>{description}</p><div className="card-links"><Link href={href}>Learn more <ArrowUpRight size={14} /></Link><a href={whatsappUrl(message)} target="_blank" rel="noreferrer">WhatsApp enquiry</a></div></div></article>;
}
