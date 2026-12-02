import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FaHeart, FaEnvelopeOpenText } from 'react-icons/fa';
import { weddingData } from '../data/weddingData';
import { BurgundyFloralCluster, GoldDivider } from './OrnamentalMotifs';

function buildHexFlakes(count = 20) {
  const palette = ['#FAF7F0', '#E6C78A', '#C6A15B'];

  return Array.from({ length: count }, (_, i) => {
    const leftPercent = ((i * 37 + 11) % 94) + 3;
    const sizePx = (i % 3) * 3 + 7; // حجم سداسي أنيق وملموس من 7px لـ 13px
    const durationSec = 13 + (i % 6) * 2.4; // نزول أبطأ وأهدى (من 13 ثانية لـ 25 ثانية)
    const delaySec = ((i * 7) % 10) * -1.2;
    const driftPx = (i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 6);
    const rotateDeg = i % 2 === 0 ? 140 : -140;
    const color = palette[i % palette.length];
    const peakOpacity = i % 2 === 0 ? 0.72 : 0.48;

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

function FallingHexSnow() {
  const prefersReducedMotion = useReducedMotion();
  const flakes = useMemo(() => buildHexFlakes(20), []);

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
              fillOpacity="0.28"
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

export default function OpeningEnvelope({ isOpen, onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpen(true);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="opening-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 burgundy-velvet-bg overflow-hidden"
          role="dialog"
          aria-modal="true"
        >
          {/* مجسمات سداسية ذهبية وعاجية تنزل ببطء وهدوء */}
          <FallingHexSnow />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={
              isOpening
                ? { y: -24, opacity: 0, scale: 1.03 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-lg bg-[#4A1A26] arch-card-frame p-3 sm:p-4 card-shadow-lux border border-[#C6A15B]/70"
          >
            <BurgundyFloralCluster className="absolute -top-6 -left-6 w-32 h-32 sm:w-44 sm:h-44 z-20" />
            <BurgundyFloralCluster
              flip
              className="absolute -bottom-6 -right-6 w-32 h-32 sm:w-44 sm:h-44 z-20"
            />

            <div className="gold-inner-arch bg-[#39121B]/95 px-6 pt-16 pb-12 sm:px-10 sm:pt-20 sm:pb-14 text-center relative z-10">
              <p className="font-amiri text-xl sm:text-2xl text-[#E6C78A] font-bold">
                {weddingData.bismillah}
              </p>

              <GoldDivider />

              <div className="my-6 space-y-2">
                <h1 className="font-amiri text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF7F0]">
                  {weddingData.couple.groomFull}
                </h1>

                <div className="flex items-center justify-center gap-3 py-1">
                  <span className="h-[1px] w-10 bg-[#C6A15B]/60" />
                  <span className="text-[#E6C78A] text-lg" aria-label="و">
                    <FaHeart />
                  </span>
                  <span className="h-[1px] w-10 bg-[#C6A15B]/60" />
                </div>

                <h2 className="font-amiri text-3xl sm:text-4xl md:text-5xl font-bold text-[#E6C78A]">
                  {weddingData.couple.brideFull}
                </h2>
              </div>

              <GoldDivider className="mb-7" />

              <motion.button
                type="button"
                onClick={handleOpenClick}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-[#C6A15B] hover:bg-[#D4B26E] text-[#2B0E15] font-cairo font-bold text-base sm:text-lg shadow-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#FAF7F0]"
              >
                <FaEnvelopeOpenText className="text-lg" />
                <span>{weddingData.opening.buttonLabel}</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}