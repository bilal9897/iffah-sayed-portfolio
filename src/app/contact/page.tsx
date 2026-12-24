'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/navbar/Navbar';
import { Footer } from '@/components/footer/Footer';
import { CONTACT_EMAIL, LOCATION_LABEL, SOCIAL_LINKS } from '@/lib/constants';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [mailtoUrl, setMailtoUrl] = useState('');
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const validate = () => {
    const next: { name?: string; email?: string; message?: string } = {};
    if (!name.trim() || name.trim().length < 2) next.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 5) {
      next.message = 'Please include a short note regarding your inquiry.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      nameInputRef.current?.focus();
      return;
    }

    const subj = subject.trim() || `Opportunity / Collaboration Inquiry from ${name.trim()}`;
    const body = [
      'Hello Iffah,',
      '',
      message.trim(),
      '',
      'Best regards,',
      name.trim(),
      `Email: ${email.trim()}`,
    ].join('\n');

    setGeneratedMessage(body);
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    setMailtoUrl(href);
    setIsSuccess(true);

    try {
      window.location.href = href;
    } catch (_) {}
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (_) {}
  };

  return (
    <>
      <Navbar onOpenContact={() => {}} />

      <main
        id="main"
        className="shell"
        style={{ paddingTop: '8rem', paddingBottom: '4rem', minHeight: '80vh', maxWidth: '58rem' }}
      >
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.875rem',
            opacity: 0.72,
            marginBottom: '1.5rem',
          }}
        >
          ← Back to home
        </Link>

        <p className="eyebrow">{LOCATION_LABEL} · Let&apos;s Connect</p>
        <h1 className="h1" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.6rem)', margin: '0.75rem 0 1rem' }}>
          Contact Iffah Sayed
        </h1>
        <p style={{ fontSize: '1.02rem', lineHeight: 1.65, color: 'var(--muted)', maxWidth: '58ch', marginBottom: '2rem' }}>
          Let&apos;s connect and explore opportunities to collaborate across Data Analytics, Cybersecurity Awareness, Business Intelligence, and Project Coordination in the UAE.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1rem',
            marginBottom: '2.25rem',
          }}
        >
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            style={{
              padding: '1.1rem 1.25rem',
              borderRadius: '1rem',
              border: '1px solid var(--line)',
              background: 'var(--surface)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem',
            }}
          >
            <span style={{ fontSize: '0.74rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)' }}>
              Email
            </span>
            <strong style={{ fontSize: '0.96rem' }}>{CONTACT_EMAIL}</strong>
          </a>

          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '1.1rem 1.25rem',
              borderRadius: '1rem',
              border: '1px solid var(--line)',
              background: 'var(--surface)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem',
            }}
          >
            <span style={{ fontSize: '0.74rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)' }}>
              LinkedIn
            </span>
            <strong style={{ fontSize: '0.96rem' }}>linkedin.com/in/iffahsayed ↗</strong>
          </a>

          <a
            href={SOCIAL_LINKS.resume}
            download="Iffah_Sayed_Resume.pdf"
            style={{
              padding: '1.1rem 1.25rem',
              borderRadius: '1rem',
              border: '1px solid var(--line)',
              background: 'var(--surface)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.25rem',
            }}
          >
            <span style={{ fontSize: '0.74rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)' }}>
              Resume
            </span>
            <strong style={{ fontSize: '0.96rem' }}>Download PDF Resume ↓</strong>
          </a>
        </div>

        <section
          style={{
            padding: 'clamp(1.35rem, 3vw, 2.2rem)',
            borderRadius: '1.35rem',
            border: '1px solid var(--line)',
            background: 'var(--surface)',
          }}
        >
          {!isSuccess ? (
            <form className="sheet__form" onSubmit={handleSubmit} noValidate>
              <div className="fld">
                <label htmlFor="cp-name">Full Name</label>
                <input
                  ref={nameInputRef}
                  id="cp-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder="Your Name"
                />
                {errors.name && <p className="fld__err">{errors.name}</p>}
              </div>

              <div className="fld">
                <label htmlFor="cp-email">Email Address</label>
                <input
                  id="cp-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  placeholder="you@company.ae"
                />
                {errors.email && <p className="fld__err">{errors.email}</p>}
              </div>

              <div className="fld">
                <label htmlFor="cp-subj">Subject</label>
                <input
                  id="cp-subj"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Role or Collaboration Topic"
                />
              </div>

              <div className="fld">
                <label htmlFor="cp-msg">Message</label>
                <textarea
                  id="cp-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                  }}
                  placeholder="Share role details, interview schedule or project inquiry..."
                />
                {errors.message && <p className="fld__err">{errors.message}</p>}
              </div>

              <button type="submit" className="btn btn--dark">
                Send Email to {CONTACT_EMAIL}
              </button>
            </form>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h2 style={{ fontSize: '1.25rem' }}>Draft Prepared</h2>
              <p style={{ color: 'var(--muted)', lineHeight: 1.55 }}>
                Your email message for <strong>{CONTACT_EMAIL}</strong> is ready. Use your mail client or copy the text below.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a href={mailtoUrl} className="btn btn--dark">
                  Open Email App
                </a>
                <button type="button" className="btn btn--outline" onClick={handleCopy}>
                  {copied ? 'Copied ✓' : 'Copy Message'}
                </button>
                <button type="button" className="btn btn--outline" onClick={() => setIsSuccess(false)}>
                  Write Another Note
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      <Footer onOpenContact={() => {}} />
    </>
  );
}
