'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PortfolioProjectDetail, FEATURED_PROJECTS } from '@/lib/iffah-data';
import { Navbar } from '@/components/navbar/Navbar';
import { Footer } from '@/components/footer/Footer';
import { ContactModal } from '@/components/modal/ContactModal';
import styles from '@/features/web-development/styles/web-project-detail.module.css';

interface ProjectDetailViewProps {
  project: PortfolioProjectDetail;
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const related = FEATURED_PROJECTS.filter((p) => p.id !== project.id);

  return (
    <div className={styles.page}>
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <Link href="/data-analytics/" className="backd show" aria-label="Back to Data Analytics">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
        <span>Back</span>
      </Link>

      <main id="main" className={styles.main}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/data-analytics/">Data Analytics</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.title}</span>
        </nav>

        <section className={styles.heroCard}>
          <span className={styles.eyebrow}>
            {project.code} · {project.category}
          </span>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.subtitle}>{project.subtitle}</p>
          <p className={styles.overview}>{project.summary}</p>

          <ul className={styles.tags} aria-label="Technologies used">
            {project.technologies.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <Link href="/data-analytics/" className={styles.btnPrimary}>
              All Analytics Work →
            </Link>
            <Link href="/resume/" className={styles.btnSecondary}>
              View Resume →
            </Link>
          </div>

          <figure className={styles.screenshotWrap}>
            <img
              src={project.previewImage}
              alt={project.altText}
              width={1280}
              height={800}
              className={styles.screenshot}
              loading="eager"
              decoding="async"
            />
          </figure>
        </section>

        <div className={styles.grid}>
          <section className={styles.sectionCard}>
            <h2 className={styles.sectionTitle}>Objective</h2>
            <p className={styles.bodyText}>{project.objective}</p>
          </section>

          <section className={styles.sectionCard}>
            <h2 className={styles.sectionTitle}>My Contribution &amp; Outcome</h2>
            <p className={styles.bodyText}>
              <strong>Contribution:</strong> {project.contribution}
            </p>
            <p className={styles.bodyText} style={{ marginTop: '0.65rem' }}>
              <strong>Outcome:</strong> {project.outcome}
            </p>
          </section>
        </div>

        <div className={styles.grid}>
          <section className={styles.sectionCard}>
            <h2 className={styles.sectionTitle}>{project.highlightsLabel}</h2>
            <ul className={styles.list}>
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className={styles.sectionCard}>
            <h2 className={styles.sectionTitle}>Analytical Workflow</h2>
            <ul className={styles.list}>
              {project.analysisOrWorkflow.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </section>
        </div>

        {related.length > 0 && (
          <section className={styles.relatedSection}>
            <h2 className={styles.sectionTitle}>Other Projects</h2>
            <div className={styles.relatedGrid}>
              {related.map((rel) => (
                <Link key={rel.id} href={rel.route} className={styles.relatedCard}>
                  <span>{rel.code} · {rel.category}</span>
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
