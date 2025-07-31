'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import EntranceSection from '@/components/EntranceSection';
import Navbar from '@/components/Navbar';
import AboutMeSection from '@/components/AboutMeSection';
import InterestsSection from '@/components/InterestsSection';
import CurrentlySection from '@/components/CurrentlySection';
import MusicSection from '@/components/MusicSection';
import StatusSection from '@/components/StatusSection';
import WindowSection from '@/components/WindowSection';
import ThoughtsSection from '@/components/ThoughtsSection';
import RecommendationsSection from '@/components/RecommendationsSection';
import Goals2025Section from '@/components/Goals2025Section';
import ConnectSection from '@/components/ConnectSection';
import PersonalitySection from '@/components/PersonalitySection';
import GuestBook from '@/components/GuestBook';
import ReadingProgress from '@/components/ReadingProgress';
import BackToTop from '@/components/BackToTop';
import CustomCursor from '@/components/CustomCursor';
import FloatingElements from '@/components/FloatingElements';
import PortfolioFooter from '@/components/PortfolioFooter';

export default function Home() {
  const [hasEntered, setHasEntered] = useState(false);

  const handleEnter = () => {
    setHasEntered(true);
  };

  return (
    <div className="min-h-screen bg-background relative">
      {/* Background floating elements */}
      <FloatingElements />

      {/* Custom cursor (desktop only) */}
      <div className="hidden md:block">
        <CustomCursor />
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Reading progress */}
      {hasEntered && <ReadingProgress />}

      {/* Back to top button */}
      {hasEntered && <BackToTop />}

      <AnimatePresence>
        {!hasEntered && (
          <EntranceSection onEnter={handleEnter} />
        )}
      </AnimatePresence>

      {hasEntered && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="relative"
        >
          <div className="space-y-0 pt-20">
            <AboutMeSection />
            <CurrentlySection />
            <MusicSection />
            <StatusSection />
            <InterestsSection />
            <WindowSection />
            <Goals2025Section />
            <ConnectSection />
            <ThoughtsSection />
            <PersonalitySection />
            <RecommendationsSection />
            <GuestBook />
            <PortfolioFooter />
          </div>
        </motion.main>
      )}
    </div>
  );
}
