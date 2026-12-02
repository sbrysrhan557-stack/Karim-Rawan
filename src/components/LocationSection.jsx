import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaExternalLinkAlt } from 'react-icons/fa';
import { weddingData } from '../data/weddingData';
import { GoldDivider } from './OrnamentalMotifs';

export default function LocationSection() {
  const { venue } = weddingData;

  return (
    <section id="location" className="relative z-10 py-14 sm:py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="relative max-w-2xl mx-auto rounded-3xl bg-[#481824]/95 border border-[#C6A15B]/80 px-6 py-12 sm:px-12 sm:py-14 text-center card-shadow-lux"
      >
        <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-[#351019] border border-[#C6A15B] text-[#E6C78A] flex items-center justify-center">
          <FaMapMarkerAlt className="text-2xl" />
        </div>

        <h2 className="font-amiri text-3xl sm:text-4xl font-bold text-[#E6C78A]">
          موقع حفل الزفاف
        </h2>

        <GoldDivider />

        <div className="mt-5 space-y-2">
          <h3 className="font-amiri text-3xl sm:text-4xl font-bold text-[#FAF7F0]">
            {venue.name}
          </h3>
          <p className="text-lg font-semibold text-[#E6C78A]">{venue.city}</p>
          <p className="text-base text-[#FAF7F0]/85 max-w-md mx-auto">{venue.address}</p>
        </div>

        <div className="mt-8">
          <motion.a
            href={venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-[#C6A15B] hover:bg-[#D4B26E] text-[#2B0E15] font-bold text-base shadow-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#FAF7F0]"
          >
            <FaMapMarkerAlt />
            <span>{venue.buttonLabel}</span>
            <FaExternalLinkAlt className="text-xs" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}