import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaCalendarAlt } from 'react-icons/fa';
import { weddingData } from '../data/weddingData';
import { BurgundyFloralCluster, GoldDivider } from './OrnamentalMotifs';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center justify-center px-4 py-16 sm:py-24 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-2xl bg-[#4A1A26] arch-card-frame p-3 sm:p-5 card-shadow-lux border border-[#C6A15B]/75"
      >
        <BurgundyFloralCluster className="absolute -top-7 -left-7 w-36 h-36 sm:w-52 sm:h-52 z-20" />
        <BurgundyFloralCluster
          flip
          className="absolute -bottom-7 -right-7 w-36 h-36 sm:w-52 sm:h-52 z-20"
        />

        <div className="gold-inner-arch bg-[#39121B]/95 px-6 pt-20 pb-14 sm:px-12 sm:pt-24 sm:pb-16 text-center relative z-10">
          <p className="font-amiri text-xl sm:text-2xl text-[#E6C78A] font-bold">
            {weddingData.bismillah}
          </p>

          <GoldDivider />

          <p className="text-xs sm:text-sm uppercase tracking-widest text-[#E6C78A]/90 font-semibold mt-2">
            دعوة زفاف
          </p>

          <div className="my-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.65 }}
              className="font-amiri text-5xl sm:text-6xl md:text-7xl font-bold text-[#FAF7F0]"
            >
              {weddingData.couple.groomShort}
            </motion.span>

            <span
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#C6A15B]/70 text-[#E6C78A] text-base"
              aria-label="و"
            >
              <FaHeart />
            </span>

            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.65 }}
              className="font-amiri text-5xl sm:text-6xl md:text-7xl font-bold text-[#E6C78A]"
            >
              {weddingData.couple.brideShort}
            </motion.span>
          </div>

          <p className="font-amiri text-lg sm:text-xl text-[#FAF7F0]/85 mb-4">
            {weddingData.couple.groomFull} &nbsp;•&nbsp; {weddingData.couple.brideFull}
          </p>

          <p className="max-w-lg mx-auto text-base sm:text-lg text-[#FAF7F0]/90 leading-relaxed">
            {weddingData.hero.subtitle}
          </p>

          <GoldDivider className="my-7" />

          <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#4B1A26] border border-[#C6A15B] text-[#E6C78A] font-semibold text-sm sm:text-base">
            <FaCalendarAlt className="text-[#C6A15B]" />
            <span>{weddingData.hero.mainDateLabel}</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}