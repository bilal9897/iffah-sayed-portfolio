'use client';

import React from 'react';
import Link from 'next/link';
import { WebProject } from '../types/web-project';

interface WebProjectCardProps {
  project: WebProject;
  index: number;
}

export function WebProjectCard({ project, index }: WebProjectCardProps) {
  const isFlipped = index % 2 !== 0;

  return (
    <article
      className={`card ${isFlipped ? 'flip' : ''}`}
      style={{ '--i': index } as React.CSSProperties}
      aria-labelledby={`wp-title-${project.id}`}
    >
      <div className="card__in">
        <div className="card__info">
          <p className="card__meta">
            <span>{project.kind}</span>
          </p>
          <h2 id={`wp-title-${project.id}`}>{project.title}</h2>
          <p className="sub">{project.subtitle}</p>
          <p className="desc">{project.description}</p>

          <ul className="tags" aria-label="Technologies and focus">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <div className="card__actions">
            <Link
              className="live"
              href={`/web-development/${project.slug}/`}
              aria-label={`View ${project.title} project details and overview`}
            >
              Project Details{' '}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>

            {project.liveUrl && (
              <a
                className="live live--secondary"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} website`}
              >
                Visit Website{' '}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
            )}
          </div>
        </div>

        <div className="stage">
          <div className="mon">
            <div className="mon__body">
              <div className="mon__screen">
                <img
                  className="page"
                  src={project.previewImage}
                  alt={project.altText}
                  width={project.width}
                  height={project.height}
                  decoding="async"
                  loading={index < 1 ? 'eager' : 'lazy'}
                />
              </div>
            </div>
            <div className="mon__neck" aria-hidden="true" />
            <div className="mon__foot" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div className="card__dim" />
    </article>
  );
}
