import React from 'react';
import Link from 'next/link';
import { DOORS } from '@/lib/constants';
import {
  ABOUT_ME,
  CAREER_OBJECTIVE,
  CERTIFICATIONS,
  CORE_INTERESTS,
  FEATURED_PROJECTS,
  KEY_STRENGTHS,
  TECHNICAL_SKILL_GROUPS,
} from '@/lib/iffah-data';
import styles from './home-overview.module.css';

const DOOR_BACKGROUNDS: Record<string, { src: string; tag: string; cta: string }> = {
  '/data-analytics/': {
    src: '/images/projects/salesinsight-dashboard.webp',
    tag: 'Analytics & BI',
    cta: 'View Analytics →',
  },
  '/cybersecurity/': {
    src: '/images/projects/cybersecurity-overview.webp',
    tag: 'Security & Forensics',
    cta: 'View Security →',
  },
  '/experience/': {
    src: '/images/projects/credit-card-analysis.webp',
    tag: 'UAE Operations',
    cta: 'View Experience →',
  },
  '/web-development/': {
    src: '/images/web-development/analyst-uae/preview.webp',
    tag: 'UAE Platforms',
    cta: 'View Platforms →',
  },
};

export function HomeOverviewSection() {
  return (
    <section
      id="portfolio-overview"
      className={styles.section}
      aria-labelledby="overviewHeading"
    >
      <div className={`shell ${styles.inner}`}>
        {/* 1. Discipline Doors Overview */}
        <div className={styles.block}>
          <header className={styles.header}>
            <div className={styles.sectionTopRow}>
              <span className={styles.eyebrow}>Focus Domains</span>
              <span className={styles.swipeHint} aria-hidden="true">
                Swipe ←→
              </span>
            </div>
            <h2 id="overviewHeading" className={styles.title}>
              Data Analytics, Cybersecurity &amp; Project Coordination
            </h2>
            <p className={styles.lead}>
              Combining BCA foundations in Cybersecurity, Digital Forensics and Data Science with hands-on UAE business operations and analytical reporting.
            </p>
          </header>

          <div className={styles.grid}>
            {DOORS.map((door, idx) => {
              const visibleDetails = door.details.slice(0, 3);
              const meta = DOOR_BACKGROUNDS[door.route] || DOOR_BACKGROUNDS['/data-analytics/'];

              return (
                <article key={door.id} className={styles.card}>
                  <img
                    src={meta.src}
                    alt=""
                    aria-hidden="true"
                    className={styles.cardBgImg}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className={styles.cardGlassScrim} aria-hidden="true" />

                  <div className={styles.cardContent}>
                    <div className={styles.cardMeta}>
                      <span className={styles.cardIndex}>0{idx + 1}</span>
                      <span className={styles.cardTag}>{meta.tag}</span>
                    </div>
                    <h3 className={styles.cardTitle}>{door.title}</h3>

                    <ul className={styles.cardList} aria-label={`${door.title} highlights`}>
                      {visibleDetails.map((detail) => (
                        <li key={detail} className={styles.chip}>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.cardFooter}>
                    <Link href={door.route} className={styles.cardLink}>
                      {meta.cta}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* 2. About Me & Career Objective */}
        <div id="about-overview" className={styles.block}>
          <header className={styles.header}>
            <span className={styles.eyebrow}>02 · Profile &amp; Direction</span>
            <h2 className={styles.title}>About Me &amp; Career Objective</h2>
          </header>

          <div className={styles.twoCol}>
            <article className={styles.surfaceCard}>
              <h3 className={styles.cardHeading}>About Me</h3>
              {ABOUT_ME.map((paragraph, i) => (
                <p key={i} className={styles.bodyPara}>
                  {paragraph}
                </p>
              ))}
            </article>

            <article className={styles.surfaceCard}>
              <h3 className={styles.cardHeading}>Career Objective</h3>
              {CAREER_OBJECTIVE.map((paragraph, i) => (
                <p key={i} className={styles.bodyPara}>
                  {paragraph}
                </p>
              ))}
              <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                <Link href="/resume/" className={styles.ctaBtn}>
                  View Structured Resume →
                </Link>
              </div>
            </article>
          </div>
        </div>

        {/* 3. Core Areas of Interest */}
        <div className={styles.block}>
          <header className={styles.header}>
            <span className={styles.eyebrow}>03 · Core Areas of Interest</span>
            <h2 className={styles.title}>Analytical, Security &amp; Coordination Focus</h2>
          </header>

          <div className={styles.threeCol}>
            {CORE_INTERESTS.map((group) => (
              <article key={group.id} className={styles.surfaceCard}>
                <span className={styles.eyebrow}>{group.eyebrow}</span>
                <h3 className={styles.cardHeading}>{group.title}</h3>
                <p className={styles.bodyPara}>{group.summary}</p>
                <ul className={styles.bulletList}>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* 4. Technical Skills & Key Strengths */}
        <div id="skills-overview" className={styles.block}>
          <header className={styles.header}>
            <span className={styles.eyebrow}>04 · Technical Skills &amp; Strengths</span>
            <h2 className={styles.title}>Capabilities, Tools &amp; Work Ethic</h2>
          </header>

          <div className={styles.threeCol}>
            {TECHNICAL_SKILL_GROUPS.map((group) => (
              <article key={group.id} className={styles.surfaceCard}>
                <span className={styles.eyebrow}>{group.category}</span>
                <h3 className={styles.cardHeading}>{group.title}</h3>
                <p className={styles.bodyPara}>{group.description}</p>
                <div className={styles.skillList}>
                  {group.skills.map((skill) => (
                    <div key={skill.name} className={styles.skillRow}>
                      <span className={styles.skillName}>{skill.name}</span>
                      <span className={styles.skillFocus}>{skill.focus}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className={styles.surfaceCard}>
            <h3 className={styles.cardHeading}>Key Strengths</h3>
            <ul className={styles.strengthWrap} aria-label="Key Strengths">
              {KEY_STRENGTHS.map((strength) => (
                <li key={strength} className={styles.strengthPill}>
                  {strength}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 5. Dedicated Project Previews */}
        <div id="projects-overview" className={styles.block}>
          <header className={styles.header}>
            <span className={styles.eyebrow}>05 · Projects</span>
            <h2 className={styles.title}>Dedicated Project Showcases</h2>
            <p className={styles.lead}>
              Each project below has its own dedicated technical breakdown covering objectives, key functionalities, technologies and my authentic contribution.
            </p>
          </header>

          <div className={styles.dedicatedProjects}>
            {FEATURED_PROJECTS.map((project) => (
              <article key={project.id} className={styles.projectFeature}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <span className={styles.eyebrow}>
                    {project.code} · {project.category}
                  </span>
                  <h3 className={styles.cardHeading} style={{ fontSize: '1.32rem' }}>
                    {project.title}
                  </h3>
                  <p style={{ fontWeight: 500, fontSize: '0.94rem', color: 'var(--foreground)' }}>
                    {project.subtitle}
                  </p>
                  <p className={styles.bodyPara}>{project.summary}</p>
                  <p className={styles.bodyPara}>
                    <strong>My Contribution:</strong> {project.contribution}
                  </p>

                  <ul className={styles.bulletList}>
                    {project.highlights.slice(0, 4).map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  <ul className={styles.techTags} aria-label="Technologies used">
                    {project.technologies.map((tech) => (
                      <li key={tech} className={styles.techTag}>
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <Link href={project.route} className={styles.ctaBtn}>
                    View {project.title} Details →
                  </Link>
                </div>

                <div className={styles.projectMedia}>
                  <img
                    src={project.previewImage}
                    alt={project.altText}
                    width={1280}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                  <p className={styles.projectMediaCap}>{project.previewNote}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* 6. Certifications & Professional Learning */}
        <div id="certifications-overview" className={styles.block}>
          <header className={styles.header}>
            <span className={styles.eyebrow}>07 · Certifications &amp; Learning</span>
            <h2 className={styles.title}>Verified Industry Credentials</h2>
          </header>

          <div className={styles.threeCol}>
            {CERTIFICATIONS.map((cert) => (
              <article key={cert.title} className={styles.certCard}>
                <span className={styles.certIssuer}>
                  {cert.issuer} · {cert.domain}
                </span>
                <h3 className={styles.certTitle}>{cert.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
