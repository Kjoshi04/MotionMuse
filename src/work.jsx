import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Images, Mail, Menu, Play, X } from 'lucide-react';
import { projects, site } from './config';
import './styles.css';
import './final-overrides.css';
import { useMediaProtection } from './useMediaProtection';

const links = [['Home', '/#home'], ['Our Work', '/#work'], ['Services', '/#services'], ['About', '/#about'], ['Contact', '/#contact']];

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.6" cy="6.7" r=".8" fill="currentColor" stroke="none" /></svg>;
}
function Mark() {
  return <a className="brand" href="/#home" aria-label="Motion Muse home"><span className="brand-symbol"><img src="/Logo.png" alt="" /></span><span className="brand-word">MOTION<br />MUSE</span></a>;
}

function GalleryHeader() {
  const [open, setOpen] = useState(false);
  return <header className="header"><div className="nav-wrap"><Mark /><nav className={`nav-links ${open ? 'nav-open' : ''}`} aria-label="Main navigation">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}</nav><button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div></header>;
}

function GalleryCard({ project, index, onPlay }) {
  const canPlay = Boolean(project.available && project.video);
  const isCarousel = project.type === 'carousel';
  return <motion.article className={`project-card work-page-card project-${project.tone}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5, delay: index * .04 }}>
    <div className="project-visual"><div className="visual-grain" />{project.thumbnail && <img className="project-poster" src={project.thumbnail} alt="" loading="lazy" decoding="async" />}<span className="visual-label">MM — {project.number}</span>{canPlay ? <button className="play-button" type="button" aria-label={`Play ${project.category}`} onClick={() => onPlay(project)}><Play size={18} fill="currentColor" /></button> : isCarousel ? <><span className="carousel-badge">INSTAGRAM CAROUSEL</span><img className="carousel-card-watermark" src="/Logo.png" alt="Motion Muse watermark" /><button className="play-button" type="button" aria-label={`View ${project.title} carousel`} onClick={() => onPlay(project)}><Images size={19} /></button></> : <span className="coming-label">VIDEO PREVIEW COMING SOON</span>}</div>
    <div className="project-meta"><div><span className="project-category">{project.category}</span><h2>{project.title}</h2></div></div><p>{project.description}</p>
  </motion.article>;
}

function CarouselSlides({ project }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = project.slides || [];
  const move = direction => setCurrentSlide(index => (index + direction + slides.length) % slides.length);
  return <div className="carousel-preview" onClick={event => event.stopPropagation()}>
    <div className={`carousel-slide-frame ${currentSlide === 2 || currentSlide === 3 ? 'carousel-watermark-left' : ''}`}>
      <img className="carousel-slide-image" src={slides[currentSlide]} alt={`${project.title}, slide ${currentSlide + 1} of ${slides.length}`} />
      <img className="carousel-watermark" src="/Logo.png" alt="Motion Muse watermark" />
      <button className="carousel-preview-arrow carousel-preview-prev" type="button" aria-label="Previous slide" onClick={() => move(-1)}><ArrowRight size={20} /></button>
      <button className="carousel-preview-arrow carousel-preview-next" type="button" aria-label="Next slide" onClick={() => move(1)}><ArrowRight size={20} /></button>
    </div>
    <div className="carousel-preview-footer"><span>SLIDE {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span><div className="carousel-preview-dots">{slides.map((slide, index) => <button key={slide} type="button" aria-label={`Show slide ${index + 1}`} aria-current={index === currentSlide ? 'true' : undefined} onClick={() => setCurrentSlide(index)} />)}</div></div>
  </div>;
}
function GalleryFooter() {
  return <footer className="footer"><div className="footer-top"><Mark /><nav className="footer-nav" aria-label="Footer navigation">{links.filter(([label]) => label !== 'About').map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav><div className="footer-socials"><a href={site.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a><a href={`mailto:${site.email}`} aria-label="Email Motion Muse"><Mail size={16} /></a></div></div><div className="footer-bottom"><span>© 2026 Motion Muse. All rights reserved.</span><span>Where Creativity Meets Motion.</span></div><div className="footer-legal"><p>Original content created by Motion Muse is protected by copyright. No copying, reproduction, redistribution, or commercial use is permitted without prior written permission from the copyright owner.</p><p>Third-party trademarks, logos, and materials remain the property of their respective owners.</p></div></footer>;
}

function WorkPage() {
  useMediaProtection();
  const [playing, setPlaying] = useState(null);
  return <><GalleryHeader /><main className="work-page"><section className="work-page-intro"><a className="back-link" href="/#work"><ArrowRight size={14} /> BACK TO HOME</a><span className="section-kicker">MOTION MUSE — PROJECTS</span><h1>Creative Work.<br /><em>Real Impact.</em></h1><p>A glimpse into what imagination and technology can create.</p></section><section className="work-page-grid" aria-label="All Motion Muse projects">{projects.map((project, index) => <GalleryCard key={project.number} project={project} index={index} onPlay={setPlaying} />)}</section></main><GalleryFooter /><AnimatePresence>{playing && <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPlaying(null)}><button aria-label="Close video" className="modal-close" onClick={() => setPlaying(null)}><X /></button>{playing.type === 'carousel' ? <CarouselSlides project={playing} /> : <div className="video-watermark-wrap" onClick={e => e.stopPropagation()}><video src={playing.video} poster={playing.thumbnail} controls controlsList="nodownload" disablePictureInPicture autoPlay preload="metadata" /><img className="video-watermark-logo" src="/Logo.png" alt="Motion Muse watermark" /></div>}</motion.div>}</AnimatePresence></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><WorkPage /></React.StrictMode>);
