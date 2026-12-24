'use client';

import React, { useState, useEffect, useRef } from 'react';
import { CONTACT_EMAIL, SOCIAL_LINKS, LOCATION_LABEL } from '@/lib/constants';
import { useFocusTrap } from '@/lib/useFocusTrap';

export interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [mailtoUrl, setMailtoUrl] = useState('');
  const [generatedText, setGeneratedText] = useState('');
  const [copied, setCopied] = useState(false);

  const modalRef = useFocusTrap<HTMLDivElement>(isOpen, onClose);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && !isSuccess) {
      const timer = setTimeout(() => nameInputRef.current?.focus(), 100);
      return () => clearTimeout(timer);
    }
    if (!isOpen) {
      setIsSuccess(false);
      setCopied(false);
      setErrors({});
    }
  }, [isOpen, isSuccess]);

  const validate = () => {
    const next: { name?: string; email?: string; message?: string } = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 5) {
      next.message = 'Please share a brief note about the role or opportunity.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const mailSubject = subject.trim() || `Portfolio Inquiry from ${name.trim()}`;
    const body = [
      `Hello Iffah,`,
      '',
      message.trim(),
      '',
      `Best regards,`,
      name.trim(),
      `Email: ${email.trim()}`,
    ].join('\n');

    setGeneratedText(body);
    const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`;
    setMailtoUrl(href);
    setIsSuccess(true);

    try {
      window.location.href = href;
    } catch (_) {}
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (_) {}
  };

  if (!isOpen) return null;

  return (
    <div
      className="sheet open"
      id="sheet"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sheetTitle"
    >
      <div className="sheet__back" onClick={onClose} />
      <div className="sheet__card" ref={modalRef}>
        <button
          type="button"
          className="sheet__close"
          onClick={onClose}
          aria-label="Close contact dialog"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 4l16 16M20 4 4 20" />
          </svg>
        </button>

        <div className="sheet__head">
          <p className="sheet__eye">{LOCATION_LABEL}</p>
          <h2 className="sheet__h" id="sheetTitle">
            Connect with Iffah Sayed
          </h2>
          <p className="sheet__p">
            Open to opportunities across Data Analytics, Cybersecurity, and Project Coordination.
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '1.15rem',
          }}
        >
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="chip"
            style={{ fontSize: '0.8rem', padding: '0.45rem 0.9rem' }}
          >
            {CONTACT_EMAIL}
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="chip"
            style={{ fontSize: '0.8rem', padding: '0.45rem 0.9rem' }}
          >
            LinkedIn ↗
          </a>
          <a
            href={SOCIAL_LINKS.resume}
            download="Iffah_Sayed_Resume.pdf"
            className="chip"
            style={{ fontSize: '0.8rem', padding: '0.45rem 0.9rem' }}
          >
            Resume PDF ↓
          </a>
        </div>

        {!isSuccess ? (
          <form className="sheet__form" onSubmit={handleSubmit} noValidate>
            <div className="fld">
              <label htmlFor="c-name">Your Name</label>
              <input
                ref={nameInputRef}
                id="c-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                }}
                placeholder="Recruiter or Hiring Manager Name"
              />
              {errors.name && <p className="fld__err">{errors.name}</p>}
            </div>

            <div className="fld">
              <label htmlFor="c-email">Your Email</label>
              <input
                id="c-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                }}
                placeholder="name@company.ae"
              />
              {errors.email && <p className="fld__err">{errors.email}</p>}
            </div>

            <div className="fld">
              <label htmlFor="c-subj">Subject (Optional)</label>
              <input
                id="c-subj"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g., Data Analyst / Project Coordinator Opportunity"
              />
            </div>

            <div className="fld">
              <label htmlFor="c-msg">Message</label>
              <textarea
                id="c-msg"
                rows={3}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                }}
                placeholder="Share role details, interview availability, or collaboration notes..."
              />
              {errors.message && <p className="fld__err">{errors.message}</p>}
            </div>

            <button type="submit" className="btn btn--dark" style={{ width: '100%' }}>
              Prepare Email to {CONTACT_EMAIL}
            </button>
          </form>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingTop: '0.5rem' }}>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.55 }}>
              Your email draft is ready for <strong>{CONTACT_EMAIL}</strong>. If your mail app did not open automatically, use the link below or copy the message.
            </p>
            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              <a href={mailtoUrl} className="btn btn--dark">
                Open Email App
              </a>
              <button type="button" className="btn btn--outline" onClick={handleCopy}>
                {copied ? 'Copied Message ✓' : 'Copy Message'}
              </button>
              <button type="button" className="btn btn--outline" onClick={() => setIsSuccess(false)}>
                Edit Message
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
