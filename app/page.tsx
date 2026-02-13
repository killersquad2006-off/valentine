'use client';

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import IntroMovie from '@/components/intro/IntroMovie';
import HeroSection from '@/components/home/HeroSection';
import CountdownTimer from '@/components/home/CountdownTimer';
import ValentineQuestion from '@/components/home/ValentineQuestion';
import CelebrationOverlay from '@/components/home/CelebrationOverlay';
import LoveLetterPopup from '@/components/home/LoveLetterPopup';
import ParticleSystem from '@/components/effects/ParticleSystem';
import CursorTrail from '@/components/effects/CursorTrail';

// Module-level variable: resets on hard refresh, persists during navigation
let introShown = false;

export default function Home() {
  const [showIntro, setShowIntro] = useState(!introShown);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showLoveLetter, setShowLoveLetter] = useState(false);

  const handleIntroComplete = () => {
    setShowIntro(false);
    introShown = true;
  };

  const handleYes = () => {
    setShowCelebration(true);
  };

  const handleCelebrationClose = () => {
    setShowCelebration(false);
    setShowLoveLetter(true);
  };

  return (
    <>
      <AnimatePresence>
        {showIntro && (
          <IntroMovie onComplete={handleIntroComplete} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCelebration && (
          <CelebrationOverlay onClose={handleCelebrationClose} />
        )}
      </AnimatePresence>

      <LoveLetterPopup
        isOpen={showLoveLetter}
        onClose={() => setShowLoveLetter(false)}
      />

      {!showIntro && (
        <>
          <CursorTrail />
          <ParticleSystem type="hearts" count={15} />
          <ParticleSystem type="petals" count={10} />

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', position: 'relative', zIndex: 10 }}>
            <HeroSection />
            <CountdownTimer />
            <ValentineQuestion onYes={handleYes} />
          </div>
        </>
      )}
    </>
  );
}
