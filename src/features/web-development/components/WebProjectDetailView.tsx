'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { WebProject } from '../types/web-project';
import { Navbar } from '@/components/navbar/Navbar';
import { Footer } from '@/components/footer/Footer';
import { ContactModal } from '@/components/modal/ContactModal';
import styles from '../styles/web-project-detail.module.css';

interface WebProjectDetailViewProps {
  project: WebProject;
  relatedProjects: WebProject[];
}

export function WebProjectDetailView({
  project,
  relatedProjects,
}: WebProjectDetailViewProps) {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className={styles.page}>
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <Link href="/web-development/" className="backd show" aria-label="Back to Web Platforms">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        <span>Back</span>
      </Link>

      <main id="main" className={styles.main}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/web-development/">Web Platforms</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.title}</span>
        </nav>

        <section className={styles.heroCard}>
          <span className={styles.eyebrow}>{project.kind}</span>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.subtitle}>{project.subtitle}</p>
          <p className={styles.overview}>{project.overview}</p>

          <ul className={styles.tags} aria-label="Technologies and skills">
            {project.tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnPrimary}
              >
                Visit Website ↗
              </a>
            )}

            <Link
              href="/web-development/"
              className={project.liveUrl ? styles.btnSecondary : styles.btnPrimary}
            >
              All Platforms →
            </Link>
          </div>

          <figure className={styles.screenshotWrap}>
            <img
              src={project.previewImage}
              alt={project.altText}
              width={project.width}
              height={project.height}
              className={styles.screenshot}
              loading="eager"
              decoding="async"
            />
          </figure>
        </section>

        <div className={styles.grid}>
          <section className={styles.sectionCard} aria-labelledby="problem-heading">
            <h2 id="problem-heading" className={styles.sectionTitle}>
              Objective &amp; Problem Context
            </h2>
            <p className={styles.bodyText}>{project.problemStatement}</p>
          </section>

          <section className={styles.sectionCard} aria-labelledby="solution-heading">
            <h2 id="solution-heading" className={styles.sectionTitle}>
              Structured Approach
            </h2>
            <p className={styles.bodyText}>{project.solution}</p>
          </section>
        </div>

        <div className={styles.grid}>
          <section className={styles.sectionCard} aria-labelledby="features-heading">
            <h2 id="features-heading" className={styles.sectionTitle}>
              Key Highlights
            </h2>
            <ul className={styles.list}>
              {project.keyFeatures.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className={styles.sectionCard} aria-labelledby="contribution-heading">
            <h2 id="contribution-heading" className={styles.sectionTitle}>
              My Contribution
            </h2>
            <ul className={styles.list}>
              {project.actualContribution.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className={styles.sectionCard} style={{ marginTop: '1.25rem' }}>
          <h2 className={styles.sectionTitle}>Platform Structure</h2>
          <div className={styles.archGrid}>
            {project.systemArchitecture.map((layer) => (
              <div key={layer.layer} className={styles.archItem}>
                <h3>{layer.layer}</h3>
                <p>{layer.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {relatedProjects.length > 0 && (
          <section className={styles.relatedSection}>
            <h2 className={styles.sectionTitle}>Other Featured Work</h2>
            <div className={styles.relatedGrid}>
              {relatedProjects.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/web-development/${rel.slug}/`}
                  className={styles.relatedCard}
                >
                  <span>{rel.kind}</span>
                  <strong>{rel.title}</strong>
                  <p>{rel.subtitle}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer onOpenContact={() => setIsContactOpen(true)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
