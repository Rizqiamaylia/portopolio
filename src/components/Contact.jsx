import { useState } from 'react';
import { profile } from '../data/portfolio.js';

export function Contact() {
  const [copyNote, setCopyNote] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyNote('Email disalin ke clipboard');
    } catch {
      setCopyNote(profile.email);
    }
    window.setTimeout(() => setCopyNote(''), 2500);
  };

  return (
    <section id="contact" className="wrap reveal">
      <div className="contact-card">
        <div className="pill">
          <span className="dot" /> Terbuka untuk peluang baru
        </div>
        <h2>Punya peluang Data Analyst atau Business Analyst?</h2>
        <p>
          Saya terbuka untuk peran yang berhubungan dengan analisis data,
          pelaporan bisnis, dan perbaikan proses operasional.
        </p>
        <div className="contact-actions">
          <a href={`mailto:${profile.email}`} className="btn">
            Kirim Email
          </a>
          <a href={profile.cvUrl} className="btn ghost" target="_blank" rel="noopener noreferrer">
            Download CV
          </a>
          <button className="btn ghost" type="button" onClick={copyEmail}>
            Salin Email
          </button>
          <a href={profile.whatsappUrl} className="btn ghost" target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </div>
        <div className="copy-note" role="status" aria-live="polite">
          {copyNote}
        </div>
        <div className="contact-socials">
          <a
            className="pill"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="pill"
            href={profile.instagram}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram @rizqiamaylia_
          </a>
          <a className="pill" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="pill" href={profile.whatsappUrl} target="_blank" rel="noopener noreferrer">
            {profile.phoneLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
