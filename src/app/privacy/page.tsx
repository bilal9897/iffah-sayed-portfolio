'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/navbar/Navbar';
import { Footer } from '@/components/footer/Footer';
import { ContactModal } from '@/components/modal/ContactModal';
import { CONTACT_EMAIL } from '@/lib/constants';

export default function PrivacyPage() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <main id="main" className="shell" style={{ paddingTop: '8rem', paddingBottom: '4rem', minHeight: '80vh', maxWidth: '48rem' }}>
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.875rem',
            opacity: 0.7,
            marginBottom: '1.5rem',
          }}
        >
          ← Back to home
        </Link>

        <p className="eyebrow">Legal &amp; Transparency</p>
        <h1 className="h1" style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', lineHeight: 1.15, marginBottom: '2rem' }}>
          Privacy Policy
        </h1>

        <div style={{ lineHeight: 1.7, opacity: 0.9, display: 'flex', flexDirection: 'column', gap: '1.75rem', fontSize: '1rem' }}>
          <section>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--foreground)' }}>1. Overview</h2>
            <p>
              This portfolio website presents the academic background, technical skills, projects, and UAE professional experience of Iffah Sayed. No invasive tracking or third-party advertising cookies are active on this site.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--foreground)' }}>2. Local Preferences</h2>
            <p>
              This site stores only your selected visual appearance preference (light or dark theme) in local browser storage to maintain consistent reading comfort between page views.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--foreground)' }}>3. Direct Communications</h2>
            <p>
              If you reach out via email or LinkedIn regarding recruitment or collaboration, your contact information is used solely to respond to your inquiry.
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--foreground)' }}>4. Contact</h2>
            <p>
              Questions may be sent directly to{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                style={{ textDecoration: 'underline', color: 'var(--foreground)' }}
              >
                {CONTACT_EMAIL}
              </a>.
            </p>
          </section>
        </div>
      </main>

      <Footer onOpenContact={() => setIsContactOpen(true)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
}
