'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/navbar/Navbar';
import { Footer } from '@/components/footer/Footer';
import { ContactModal } from '@/components/modal/ContactModal';
import { CONTACT_EMAIL, LOCATION_LABEL, SOCIAL_LINKS } from '@/lib/constants';
import {
  ABOUT_ME,
  CAREER_OBJECTIVE,
  CERTIFICATIONS,
  EXPERIENCE_LIST,
  FEATURED_PROJECTS,
  KEY_STRENGTHS,
  TECHNICAL_SKILL_GROUPS,
} from '@/lib/iffah-data';
import styles from './domain-room.module.css';

export function ResumeView() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className={styles.page}>
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <Link href="/" className={`backd show ${styles.noPrint}`} aria-label="Back to home">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        <span>Home</span>
      </Link>

      <main id="main" className={styles.main}>
        <section className={styles.heroBox}>
          <span className={styles.eyebrow}>Curriculum Vitae · {LOCATION_LABEL}</span>
          <h1 className={styles.title}>Iffah Sayed</h1>
          <p className={styles.lead}>
            Data Analytics | Cybersecurity | Project Coordination — Turning data into insights, technology into solutions, and ideas into organised execution.
          </p>
          <div className={`${styles.actions} ${styles.noPrint}`}>
            <a
              href={SOCIAL_LINKS.resume}
              download="Iffah_Sayed_Resume.pdf"
              className={styles.btnPrimary}
            >
              Download Resume PDF ↓
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className={styles.btnSecondary}
            >
              Print / Save View
            </button>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnSecondary}
            >
              LinkedIn ↗
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.btnSecondary}>
              {CONTACT_EMAIL}
            </a>
          </div>
        </section>

        <article className={styles.resumeSheet}>
          <div>
            <span className={styles.eyebrow}>Profile &amp; Career Objective</span>
            <p className={styles.bodyText} style={{ marginTop: '0.45rem' }}>
              {ABOUT_ME[0]} {ABOUT_ME[1]}
            </p>
            <p className={styles.bodyText} style={{ marginTop: '0.45rem' }}>
              {CAREER_OBJECTIVE[0]}
            </p>
          </div>

          <div>
            <span className={styles.eyebrow}>Professional Experience</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', marginTop: '0.55rem' }}>
              {EXPERIENCE_LIST.map((exp) => (
                <div key={exp.id}>
                  <h2 className={styles.cardSub}>
                    {exp.role} — {exp.organization} | {exp.location}
                  </h2>
                  <ul className={styles.list} style={{ marginTop: '0.4rem' }}>
                    {exp.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className={styles.eyebrow}>Selected Projects</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginTop: '0.55rem' }}>
              {FEATURED_PROJECTS.slice(0, 3).map((p) => (
                <div key={p.id}>
                  <h2 className={styles.cardSub}>
                    {p.code} — {p.title}: {p.subtitle}
                  </h2>
                  <p className={styles.bodyText}>{p.summary}</p>
                  <p className={styles.bodyText}>
                    <strong>Contribution:</strong> {p.contribution} · <strong>Tools:</strong> {p.technologies.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className={styles.eyebrow}>Technical Skills &amp; Core Strengths</span>
            <div className={`${styles.sectionGrid} ${styles.sectionGridThree}`} style={{ marginTop: '0.6rem' }}>
              {TECHNICAL_SKILL_GROUPS.map((g) => (
                <div key={g.id}>
                  <h2 className={styles.cardSub} style={{ marginBottom: '0.4rem' }}>{g.title}</h2>
                  <ul className={styles.list}>
                    {g.skills.map((s) => (
                      <li key={s.name}>{s.name}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <ul className={styles.tags} style={{ marginTop: '0.9rem' }}>
              {KEY_STRENGTHS.map((st) => (
                <li key={st} className={styles.tag}>{st}</li>
              ))}
            </ul>
          </div>

          <div>
            <span className={styles.eyebrow}>Education &amp; Certifications</span>
            <p className={styles.bodyText} style={{ marginTop: '0.45rem' }}>
              <strong>Bachelor of Computer Applications (BCA)</strong> — Specialising in Cybersecurity, Digital Forensics and Data Science
            </p>
            <ul className={styles.list} style={{ marginTop: '0.45rem' }}>
              {CERTIFICATIONS.map((c) => (
                <li key={c.title}>
                  {c.title} ({c.issuer})
                </li>
              ))}
            </ul>
          </div>
        </article>
      </main>

      <Footer onOpenContact={() => setIsContactOpen(true)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
