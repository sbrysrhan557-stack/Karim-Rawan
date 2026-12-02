import React from 'react';
import { motion } from 'framer-motion';
import { FaHeart, FaWhatsapp } from 'react-icons/fa';
import { weddingData } from '../data/weddingData';
import { GoldDivider } from './OrnamentalMotifs';

const WHATSAPP_URL = 'https://wa.me/201020789236';

export default function FamilyAndFooter() {
  return (
    <>
      <section id="families" className="relative z-10 py-12 sm:py-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto text-center rounded-3xl bg-[#481824]/90 border border-[#C6A15B]/75 px-6 py-10 sm:px-12 sm:py-12 card-shadow-lux"
        >
          <p className="text-xs sm:text-sm uppercase tracking-widest font-semibold text-[#E6C78A] mb-3">
            يتشرف بدعوتكم
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-7 my-4">
            <span className="font-amiri text-3xl sm:text-4xl font-bold text-[#FAF7F0]">
              {weddingData.families.list[0]}
            </span>
            <span className="text-[#C6A15B] font-amiri text-2xl font-bold">&amp;</span>
            <span className="font-amiri text-3xl sm:text-4xl font-bold text-[#FAF7F0]">
              {weddingData.families.list[1]}
            </span>
          </div>

          <GoldDivider />

          <p className="mt-4 font-amiri text-xl sm:text-2xl text-[#FAF7F0]/95 leading-relaxed">
            {weddingData.families.invitationNote}
          </p>
        </motion.div>
      </section>

      <footer className="relative z-10 mt-10 bg-[#290C13] text-[#FAF7F0] border-t border-[#C6A15B]/70 py-12 px-4 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <p className="font-amiri text-2xl sm:text-3xl font-bold text-[#FAF7F0]">
            {weddingData.footer.giftMessage}
          </p>

          <p className="font-amiri text-xl sm:text-2xl text-[#E6C78A]">
            {weddingData.footer.blessing}
          </p>

          <div className="pt-4 flex items-center justify-center gap-3 font-amiri text-2xl sm:text-3xl font-bold">
            <span>{weddingData.couple.groomShort}</span>
            <FaHeart className="text-[#C6A15B] text-lg" />
            <span>{weddingData.couple.brideShort}</span>
          </div>

          <div className="mt-8 border-t border-[#C6A15B]/25 pt-5 text-xs sm:text-sm text-[#FAF7F0]/75">
            <span>© {new Date().getFullYear()} All rights reserved — </span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              aria-label="تواصل مع SabrySaleh عبر واتساب"
              className="inline-flex items-center gap-1.5 font-semibold text-[#E6C78A] underline-offset-4 transition-colors hover:text-[#FAF7F0] hover:underline"
            >
              <FaWhatsapp className="h-4 w-4 text-[#E6C78A]" />
              <span>SabrySaleh</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}