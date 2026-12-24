'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { useWebStackAnimation } from '@/features/web-development/hooks/useWebStackAnimation';
import { Navbar } from '@/components/navbar/Navbar';
import { ContactModal } from '@/components/modal/ContactModal';

export interface DoorShowcaseItem {
  id: string;
  kind: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  primaryLabel: string;
  primaryHref: string;
  primaryExternal?: boolean;
  secondaryLabel?: string;
  secondaryHref?: string;
  previewImage: string;
  altText: string;
  width?: number;
  height?: number;
}

export interface StackedDoorRoomProps {
  roomClass?: string;
  heading: string;
  intro: string;
  countLabel: string;
  items: DoorShowcaseItem[];
  footerEyebrow: string;
  footerHeading: string;
  footerCtaLabel: string;
  footerCtaHref: string;
}

export function StackedDoorRoom({
  roomClass = 'room-web-dev',
  heading,
  intro,
  countLabel,
  items,
  footerEyebrow,
  footerHeading,
  footerCtaLabel,
  footerCtaHref,
}: StackedDoorRoomProps) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const stackRef = useRef<HTMLElement>(null);

  useWebStackAnimation(stackRef);

  return (
    <div className={roomClass}>
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <Link href="/#works" className="backd show" aria-label="Back to domain doors">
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
        <span>Back to domains</span>
      </Link>

      <main id="main" className="wrap">
        <section className="intro">
          <h1>{heading}</h1>
          <div>
            <p>{intro}</p>
            <span className="count">{countLabel}</span>
          </div>
        </section>

        <section className="stack" id="stack" ref={stackRef} aria-label={heading}>
          {items.map((item, idx) => {
            const isFlipped = idx % 2 !== 0;
            return (
              <article
                key={item.id}
                className={`card ${isFlipped ? 'flip' : ''}`}
                style={{ '--i': idx } as React.CSSProperties}
                aria-labelledby={`card-title-${item.id}`}
              >
                <div className="card__in">
                  <div className="card__info">
                    <p className="card__meta">
                      <span>{item.kind}</span>
                    </p>
                    <h2 id={`card-title-${item.id}`}>{item.title}</h2>
                    <p className="sub">{item.subtitle}</p>
                    <p className="desc">{item.description}</p>

                    <ul className="tags" aria-label="Key skills and technologies">
                      {item.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>

                    <div className="card__actions">
                      {item.primaryExternal ? (
                        <a
                          className="live"
                          href={item.primaryHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.primaryLabel}{' '}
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
                      ) : (
                        <Link className="live" href={item.primaryHref}>
                          {item.primaryLabel}{' '}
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
                      )}

                      {item.secondaryLabel && item.secondaryHref && (
                        item.secondaryHref.startsWith('http') ? (
                          <a
                            className="live live--secondary"
                            href={item.secondaryHref}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {item.secondaryLabel}{' '}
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
                        ) : (
                          <Link className="live live--secondary" href={item.secondaryHref}>
                            {item.secondaryLabel}{' '}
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
                        )
                      )}
                    </div>
                  </div>

                  <div className="stage">
                    <div className="mon">
                      <div className="mon__body">
                        <div className="mon__screen">
                          <img
                            className="page"
                            src={item.previewImage}
                            alt={item.altText}
                            width={item.width || 1280}
                            height={item.height || 800}
                            decoding="async"
                            loading={idx < 1 ? 'eager' : 'lazy'}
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
          })}
        </section>
      </main>

      <div className="sfw">
        <footer className="sf" id="contact-footer">
          <div className="sf__in">
            <p className="sf__eye">
              <i />
              {footerEyebrow}
            </p>
            <h2 className="sf__h">{footerHeading}</h2>
            <Link href={footerCtaHref} className="sf__btn">
              <span>{footerCtaLabel}</span>
            </Link>
          </div>
        </footer>
      </div>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
