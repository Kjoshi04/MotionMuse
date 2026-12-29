import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, X } from 'lucide-react';
import { services, site } from './config';

export function InquiryModal({ open, onClose }) {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function closeModal() {
    setSubmitted(false);
    setStatus('');
    onClose();
  }

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    if (!site.appsScriptUrl) {
      setStatus('The inquiry email service needs its Google Apps Script URL set up first.');
      return;
    }
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    setSending(true);
    setStatus('Sending…');
    try {
      await fetch(site.appsScriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: JSON.stringify(values),
      });
      form.reset();
      setSubmitted(true);
    } catch {
      setStatus('Could not reach the inquiry service. Please try again.');
    } finally {
      setSending(false);
    }
  }

  return <AnimatePresence>{open && <motion.div className="modal inquiry-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeModal}>
    {submitted ? <motion.div className="inquiry-modal-card inquiry-confirmation-card" role="dialog" aria-modal="true" aria-labelledby="inquiry-confirm-title" initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .98 }} onClick={event => event.stopPropagation()}>
      <span className="inquiry-confirm-icon"><Check size={28} /></span>
      <span className="section-kicker">LET’S CREATE TOGETHER</span>
      <h2 id="inquiry-confirm-title">Query submitted.</h2>
      <p className="inquiry-intro">Thank you for reaching out. You will receive a response soon.</p>
      <button className="button button-primary inquiry-confirm-close" type="button" onClick={closeModal}>Close</button>
    </motion.div> : <motion.div className="inquiry-modal-card" role="dialog" aria-modal="true" aria-labelledby="inquiry-title" initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .98 }} onClick={event => event.stopPropagation()}>
      <button className="modal-close" type="button" aria-label="Close inquiry form" onClick={closeModal}><X /></button>
      <span className="section-kicker">LET’S CREATE TOGETHER</span>
      <h2 id="inquiry-title">Tell us about your project.</h2>
      <p className="inquiry-intro">Share a few details and we’ll take it from there.</p>
      <form className="contact-form" onSubmit={submit}>
        <input className="inquiry-honeypot" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
        <div className="form-row"><label>Full Name<input name="name" autoComplete="name" placeholder="Your name" required maxLength="120" /></label><label>Work Email<input name="email" type="email" autoComplete="email" placeholder="you@brand.com" required maxLength="254" /></label></div>
        <div className="form-row"><label>Brand Name<input name="brand" placeholder="Your brand" required maxLength="120" /></label><label>Service Interested In<span className="select-wrap"><select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(service => <option key={service[0]}>{service[1]}</option>)}</select><ChevronDown size={15} /></span></label></div>
        <label>Project Details<textarea name="details" rows="3" placeholder="Tell us what you have in mind…" required maxLength="5000" /></label>
        <div className="form-submit"><button className="button button-primary" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send Inquiry'} <ArrowUpRight size={16} /></button><span role="status" aria-live="polite">{sending ? "" : status}</span></div>
      </form>
    </motion.div>}
  </motion.div>}</AnimatePresence>;
}


