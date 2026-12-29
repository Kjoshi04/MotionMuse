import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, Mail, Menu, X } from 'lucide-react';
import { site } from './config';
import './styles.css';
import './final-overrides.css';
import { InquiryModal } from './InquiryModal';
import { useMediaProtection } from './useMediaProtection';

const links = [['Home', '/#home'], ['Our Work', '/#work'], ['Services', '/#services'], ['About', '/about.html'], ['Contact', '/#contact']];

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.6" cy="6.7" r=".8" fill="currentColor" stroke="none" /></svg>;
}
function Brand() {
  return <a className="brand" href="/#home" aria-label="Motion Muse home"><span className="brand-symbol"><img src="/Logo.png" alt="" /></span><span className="brand-word">MOTION<br />MUSE</span></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header"><div className="nav-wrap"><Brand /><nav className={`nav-links ${open ? 'nav-open' : ''}`} aria-label="Main navigation">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}</nav><button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div></header>;
}

function Footer() {
  return <footer className="footer"><div className="footer-top"><Brand /><nav className="footer-nav" aria-label="Footer navigation">{links.filter(([label]) => label !== 'About').map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav><div className="footer-socials"><a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a><a href={`mailto:${site.email}`} aria-label="Email Motion Muse"><Mail size={16} /></a></div></div><div className="footer-bottom"><span>© 2026 Motion Muse. All rights reserved.</span><span>Where Creativity Meets Motion.</span></div><div className="footer-legal"><p>Original content created by Motion Muse is protected by copyright. No copying, reproduction, redistribution, or commercial use is permitted without prior written permission from the copyright owner.</p><p>Third-party trademarks, logos, and materials remain the property of their respective owners.</p></div></footer>;
}

function AboutPage() {
  useMediaProtection();
  const [inquiryOpen, setInquiryOpen] = useState(false);
  return <><Header /><main className="about-page" id="about-story"><section className="about-page-hero"><div className="about-page-copy"><span className="section-kicker">ABOUT MOTION MUSE</span><h1>We turn imagination into <em>visual experiences.</em></h1><p>Motion Muse is an AI-powered creative advertising studio focused on producing compelling UGC-style content, product commercials and digital advertising visuals.</p></div><div className="about-page-image"><img src="/motion_muse_architecture_crisp.png" alt="A person walking through a cinematic architectural space" /></div></section><section className="about-page-story"><span className="section-kicker">OUR POINT OF VIEW</span><div><h2>Creative thinking.<br /><em>Made to move.</em></h2><p>We combine creative storytelling, emerging AI technologies and thoughtful visual direction to help brands bring ideas to life.</p><p>Our mission is simple: make exceptional creative content more accessible to ambitious brands. Every project starts with a clear understanding of the brand, the audience and the story worth telling.</p><button className="button button-primary" type="button" onClick={() => setInquiryOpen(true)}>Start a project <ArrowRight size={15} /></button></div></section></main><Footer /><InquiryModal open={inquiryOpen} onClose={() => setInquiryOpen(false)} /></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><AboutPage /></React.StrictMode>);
