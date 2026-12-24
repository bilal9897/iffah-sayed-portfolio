'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { SOCIAL_LINKS } from '@/lib/constants';
import { scrollToSection } from '@/lib/utils';

export interface CTAProps {
  onOpenContact?: () => void;
}

export function CTA(_props: CTAProps) {
  return (
    <div className="ctas rv" style={{ ['--d' as string]: '720ms' }}>
      <Button
        variant="dark"
        arrow
        onClick={() => scrollToSection('works')}
        className="cta-explore-btn"
      >
        <span>Explore My Work</span>
      </Button>

      <a
        href={SOCIAL_LINKS.resume}
        download="Iffah_Sayed_Resume.pdf"
        aria-label="Download Iffah Sayed Resume PDF"
        className="pill pill--outline"
      >
        <span className="pill__in">
          <span>Download Resume</span>
        </span>
      </a>
    </div>
  );
}
