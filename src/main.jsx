import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, Gem, Globe, Heart, Images, Mail, Menu, Play, Sparkles, Star, X, Zap } from 'lucide-react';
import { industries, projects, services, site } from './config';
import './styles.css';
import './final-overrides.css';
import { InquiryModal } from './InquiryModal';
import { useMediaProtection } from './useMediaProtection';

const rise = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: [.2, .7, .2, 1] } } };
const nav = [['Home', '#home'], ['Our Work', '#work'], ['Services', '#services'], ['About', '#about'], ['Contact', '#contact']];

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.6" cy="6.7" r=".8" fill="currentColor" stroke="none" /></svg>;
}
function Logo({ compact = false }) {
  return <a className={`brand ${compact ? 'brand-compact' : ''}`} href="#home" aria-label="Motion Muse home"><span className="brand-symbol"><img src="/Logo.png" alt="" /></span><span className="brand-word">MOTION<br />MUSE</span></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header"><div className="nav-wrap"><Logo />
    <nav className={`nav-links ${open ? 'nav-open' : ''}`} aria-label="Main navigation">{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a className="mobile-cta" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={15} /></a></nav>
    <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </div></header>;
}

function Hero({ onStartProject }) {
  return <section className="hero section-pad" id="home"><div className="hero-glow" /><div className="hero-copy">
    <motion.h1 initial="hidden" animate="show" variants={rise} transition={{ delay: .08 }}>WE CREATE<br />CONTENT THAT<br /><em>MOVES</em> BRANDS.</motion.h1>
    <motion.div className="hero-bottom" initial="hidden" animate="show" variants={rise} transition={{ delay: .18 }}><p>From scroll-stopping AI UGC to cinematic product commercials, we transform creative ideas into powerful visual experiences that help brands stand out.</p><div className="hero-actions"><a className="button button-primary" href="#work">Explore our work <ArrowDown size={16} /></a><button className="button button-quiet start-project-button" type="button" onClick={onStartProject}>Start a project <ArrowUpRight size={16} /></button></div></motion.div>
  </div>
  <motion.div className="hero-art" initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .3 }}>
    <div className="hero-video-frame"><img src="/motion_muse_beauty_crisp.png" alt="Motion Muse beauty campaign portrait and product" /><span className="hero-video-tag">MOTION MUSE — FILM 01</span></div>
    <div className="hero-product-card"><div className="hero-product-bottle"><i /></div><span>PRODUCT<br />IN FOCUS</span></div>
    <div className="art-orbit orbit-one" /><span className="art-note">IDEAS, MADE VISIBLE <ArrowUpRight size={14} /></span>
  </motion.div>
  <div className="hero-index"><span>SCROLL TO EXPLORE</span><span>01 — 05</span></div>
  </section>;
}

function ProjectCard({ project, index, onPlay }) {
  return <motion.article className={`project-card project-${project.tone}`} variants={rise} initial="hidden" whileInView="show" viewport={{ once: true, amount: .18 }}>
    <div className="project-visual"><div className="visual-grain" /><div className="visual-shape shape-a" /><div className="visual-shape shape-b" />{project.thumbnail && <img className="project-poster" src={project.thumbnail} alt="" loading="lazy" decoding="async" />}<div className="visual-label">MM — {project.number}</div>
      {project.available && project.video ? <button className="play-button" aria-label={`Play ${project.title}`} onClick={() => onPlay(project)}><Play fill="currentColor" size={18} /></button> : <span className="soon-badge">{index < 2 ? 'VIDEO SLOT' : 'COMING SOON'}</span>}
      <span className="visual-word">{['FORM', 'OBJECT', 'GLOW', 'DAILY', 'NEW'][index]}</span>
    </div><div className="project-meta"><div><span className="project-category">{project.category}</span><h3>{project.title}</h3></div><span className="project-arrow"><ArrowUpRight size={19} /></span></div><p>{project.description}</p>
  </motion.article>;
}

function Work() {
  const [playing, setPlaying] = useState(null);
  return <section className="work section-pad" id="work"><div className="section-heading"><div><span className="section-kicker">OUR WORK</span><h2>Creative Work. <em>Real Impact.</em></h2></div><div className="heading-aside"><a href="/work.html" className="text-link">View more <ArrowRight size={15} /></a></div></div>
    <motion.div className="project-grid home-project-grid" initial="hidden" whileInView="show" viewport={{ once: true, amount: .08 }} transition={{ staggerChildren: .09 }}>{projects.slice(0, 4).map((p, i) => <ProjectCard key={p.number} project={p} index={i} onPlay={setPlaying} />)}</motion.div>
    <div className="work-foot"><span>FIVE FRAMES. ENDLESS POSSIBILITIES.</span><a className="button button-outline" href="#contact">Discuss your project <ArrowUpRight size={16} /></a></div>
    <AnimatePresence>{playing && <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPlaying(null)}><button aria-label="Close video" className="modal-close"><X /></button><div className="video-watermark-wrap" onClick={e => e.stopPropagation()}><video src={playing.video} poster={playing.thumbnail} controls controlsList="nodownload" disablePictureInPicture autoPlay preload="metadata" /><img className="video-watermark-logo" src="/Logo.png" alt="Motion Muse watermark" /></div></motion.div>}</AnimatePresence>
  </section>;
}

function Services() {
  return <section className="services section-pad" id="services"><div className="service-layout"><div className="service-left"><span className="section-kicker">WHAT WE CREATE</span><h2 className="services-title">Creative solutions designed<br />to make your brand <em>impossible to ignore.</em></h2><div className="service-list">{services.map(([num, title, desc], i) => { const Icon = [Play, Sparkles, Gem, Images][i]; return <article className="service-row" key={num}><span className="service-num">{num}</span><h3>{title}</h3><p>{desc}</p><span className="service-plus"><Icon size={21} strokeWidth={1.4} /></span></article>; })}</div></div><div className="service-film"><img className="service-photo" src="/motion_muse_studio_crisp.png" alt="Creative production studio on set" loading="lazy" /></div></div>
  </section>;
}

function Why() {
  return <section className="why section-pad" id="about"><div className="why-art"><img className="why-photo" src="/motion_muse_architecture_crisp.png" alt="A person walking through a cinematic architectural space" loading="lazy" /></div><div className="why-copy"><span className="section-kicker">WHY MOTION MUSE</span><h2>More than a creative agency.<br /><em>A creative partner.</em></h2><p>We blend the power of AI with creative storytelling to produce high-quality, engaging content that brings brand ideas to life.</p><a className="button button-outline" href="/about.html">About us <ArrowRight size={15}/></a></div><div className="why-points">{[['AI-Powered Creativity',Zap],['Premium Quality',Star],['Global Perspective',Globe],['Brand-Focused',Heart]].map(([text, Icon]) => <div className="why-point" key={text}><span className="why-icon"><Icon size={30} strokeWidth={1.6}/></span><p>{text}</p></div>)}</div></section>;
}

function Process() {
  const steps = [['01', 'DISCOVER', 'We understand your brand, audience, objectives and creative requirements.'], ['02', 'CONCEPTUALIZE', 'We develop the creative direction, script and visual concept.'], ['03', 'CREATE', 'We produce your AI-powered UGC videos, product visuals and advertisements.'], ['04', 'DELIVER', 'We deliver polished, platform-ready creative assets.']];
  return <section className="process section-pad"><div className="section-heading"><div><span className="section-kicker">THE WAY WE WORK <span>04 / 05</span></span><h2>FROM IDEA<br /><em>TO IMPACT.</em></h2></div><p className="process-intro">A clear, collaborative path from first thought to final frame.</p></div><div className="process-grid">{steps.map(([num, title, body]) => <article className="process-step" key={num}><span className="process-num">{num}</span><span className="process-line" /><h3>{title}</h3><p>{body}</p></article>)}</div></section>;
}

function Industries() {
  return <section className="industries section-pad"><div className="industries-title"><span className="section-kicker">WHO WE WORK WITH</span><h2>BUILT FOR BRANDS<br /><em>WITH VISION.</em></h2></div><div className="industry-list">{industries.map((name, i) => <div key={name} className="industry-item"><span>0{i + 1}</span><h3>{name}</h3><ArrowUpRight size={17} /></div>)}</div></section>;
}

function About() {
  return <section className="about section-pad" id="about"><div className="about-art"><div className="about-disc"><div className="about-disc-inner" /><span>MM</span></div><div className="about-note">IMAGINATION<br />IN MOTION <ArrowUpRight size={14} /></div></div><div className="about-copy"><span className="section-kicker">A LITTLE ABOUT US <span>05 / 05</span></span><h2>WE TURN<br />IMAGINATION INTO<br /><em>VISUAL EXPERIENCES.</em></h2><p>Motion Muse is an AI-powered creative advertising studio focused on producing compelling UGC-style content, product commercials and digital advertising visuals.</p><p>We combine creative storytelling, emerging AI technologies and visual direction to help brands bring their ideas to life.</p><p>Our mission is simple: make exceptional creative content more accessible to ambitious brands.</p><Logo compact /></div></section>;
}

function Contact({ onOpenInquiry }) {
  return <section className="contact section-pad" id="contact"><div className="contact-head"><span className="section-kicker">LET’S CREATE TOGETHER</span><h2>Ready to bring your ideas to life?</h2><button className="contact-cta" type="button" onClick={onOpenInquiry}>Get in touch <ArrowRight size={15}/></button></div></section>;
}

function Footer() {
  return <footer className="footer"><div className="footer-top"><Logo /><nav className="footer-nav" aria-label="Footer navigation">{nav.filter(([label]) => label !== 'About').map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav><div className="footer-socials"><a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a><a href={`mailto:${site.email}`} aria-label="Email Motion Muse"><Mail size={16}/></a></div></div><div className="footer-bottom"><span>© 2026 Motion Muse. All rights reserved.</span><span>Where Creativity Meets Motion.</span></div><div className="footer-legal"><p>Original content created by Motion Muse is protected by copyright. No copying, reproduction, redistribution, or commercial use is permitted without prior written permission from the copyright owner.</p><p>Third-party trademarks, logos, and materials remain the property of their respective owners.</p></div></footer>;
}

function App() { useMediaProtection(); const [inquiryOpen, setInquiryOpen] = useState(false); useEffect(() => { const sectionId = decodeURIComponent(window.location.hash.slice(1)); if (!sectionId) return; const timer = window.setTimeout(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60); return () => window.clearTimeout(timer); }, []); return <><Header /><main><Hero onStartProject={() => setInquiryOpen(true)} /><Work /><Services /><Why /><Contact onOpenInquiry={() => setInquiryOpen(true)} /></main><Footer /><InquiryModal open={inquiryOpen} onClose={() => setInquiryOpen(false)} /></>; }

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
