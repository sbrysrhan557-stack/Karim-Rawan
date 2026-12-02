import React, { useMemo, useState } from 'react';
import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import OpeningEnvelope from './components/OpeningEnvelope';
import HeroSection from './components/HeroSection';
import CountdownSection from './components/CountdownSection';
import EventsSection from './components/EventsSection';
import LocationSection from './components/LocationSection';
import FamilyAndFooter from './components/FamilyAndFooter';
import MusicPlayer from './components/MusicPlayer';
import { FloatingPetals } from './components/OrnamentalMotifs';

const WHATSAPP_URL = 'https://wa.me/201020789236';

function buildHexSnowFlakes(count = 22) {
  const palette = ['#FAF7F0', '#E6C78A', '#C6A15B'];

  return Array.from({ length: count }, (_, i) => {
    const leftPercent = ((i * 37 + 11) % 94) + 3;
    const sizePx = (i % 3) * 3 + 7;
    const durationSec = 15 + (i % 6) * 2.6;
    const delaySec = ((i * 7) % 10) * -1.4;
    const driftPx = (i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 6);
    const rotateDeg = i % 2 === 0 ? 140 : -140;
    const color = palette[i % palette.length];
    const peakOpacity = i % 2 === 0 ? 0.68 : 0.44;

    return {
      id: i,
      leftPercent,
      sizePx,
      durationSec,
      delaySec,
      driftPx,
      rotateDeg,
      color,
      peakOpacity,
    };
  });
}

function FallingHexSnowOverlay() {
  const prefersReducedMotion = useReducedMotion();
  const flakes = useMemo(() => buildHexSnowFlakes(22), []);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {flakes.map((flake) => (
        <motion.div
          key={flake.id}
          initial={{
            top: '-8%',
            left: `${flake.leftPercent}%`,
            x: 0,
            rotate: 0,
            opacity: 0,
          }}
          animate={{
            top: ['-8%', '108%'],
            x: [0, flake.driftPx, -flake.driftPx * 0.65, 0],
            rotate: [0, flake.rotateDeg * 0.5, flake.rotateDeg],
            opacity: [0, flake.peakOpacity, flake.peakOpacity, 0],
          }}
          transition={{
            duration: flake.durationSec,
            delay: flake.delaySec,
            repeat: Infinity,
            repeatType: 'loop',
            ease: 'linear',
          }}
          style={{
            width: `${flake.sizePx}px`,
            height: `${flake.sizePx}px`,
          }}
          className="absolute"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-full w-full"
            style={{ filter: `drop-shadow(0 0 6px ${flake.color}55)` }}
          >
            <polygon
              points="12,2 20.66,7 20.66,17 12,22 3.34,17 3.34,7"
              fill={flake.color}
              fillOpacity="0.26"
              stroke={flake.color}
              strokeWidth="1.5"
            />
            <polygon
              points="12,6.2 17,9.1 17,14.9 12,17.8 7,14.9 7,9.1"
              stroke={flake.color}
              strokeOpacity="0.55"
              strokeWidth="0.9"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export default function App() {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const [startMusic, setStartMusic] = useState(false);

  const handleOpenInvitation = (playMusic) => {
    setStartMusic(playMusic);
    setTimeout(() => {
      setIsInvitationOpen(true);
    }, 550);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir="rtl"
        className="min-h-screen burgundy-velvet-bg text-[#FAF7F0] relative overflow-x-hidden"
      >
        <FallingHexSnowOverlay />
        <FloatingPetals />

        <OpeningEnvelope isOpen={isInvitationOpen} onOpen={handleOpenInvitation} />

        {isInvitationOpen && (
          <main className="relative z-10">
            <HeroSection />
            <CountdownSection />
            <EventsSection />
            <LocationSection />
            <div className="mx-auto text-center opacity-60">
                        <a
                          href={WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          dir="ltr"
                          aria-label="تواصل مع SabrySaleh عبر واتساب"
                          className="inline-flex items-center gap-1.5 font-semibold text-[#E6C78A] underline-offset-4 transition-colors hover:text-[#FAF7F0] hover:underline"
                        >
                          <span className="font-amiri text-center text-lg">Sabry Saleh</span>
                        </a>
                      </div>
            <FamilyAndFooter />
          </main>
        )}

        <MusicPlayer shouldStart={startMusic} />
      </div>
    </MotionConfig>
  );
}