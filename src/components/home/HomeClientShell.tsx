'use client';

import React, { useState } from 'react';
import { useLenis } from '@/hooks/useLenis';
import { Navbar } from '@/components/navbar/Navbar';
import { Hero } from '@/components/hero/Hero';
import { DoorsSection } from '@/components/animations/DoorsSection';
import { StorySection } from '@/components/animations/StorySection';
import { Footer } from '@/components/footer/Footer';
import { BackToTop } from '@/components/footer/BackToTop';
import { ContactModal } from '@/components/modal/ContactModal';

interface HomeClientShellProps {
  children?: React.ReactNode;
}

export function HomeClientShell({ children }: HomeClientShellProps) {
  useLenis();
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      <main id="main">
        {/* Hero Section */}
        <Hero onOpenContact={() => setIsContactOpen(true)} />

        {/* Doors / Disciplines Section */}
        <DoorsSection />

        {/* Story / Timeline Section */}
        <StorySection />

        {/* Server-rendered indexable overview, featured project links & AEO FAQ */}
        {children}
      </main>

      {/* Footer */}
      <Footer onOpenContact={() => setIsContactOpen(true)} />

      {/* Floating circular Back To Top button */}
      <BackToTop />

      {/* Modals */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </>
  );
}
