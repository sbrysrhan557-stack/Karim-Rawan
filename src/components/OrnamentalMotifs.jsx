import React from 'react';
import { motion } from 'framer-motion';

export function BurgundyFloralCluster({ className = '', flip = false }) {
  return (
    <motion.svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={{ rotate: flip ? [-1, 1.5, -1] : [1, -1.5, 1] }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      className={`pointer-events-none select-none ${
        flip ? '-scale-x-100 -scale-y-100' : ''
      } ${className}`}
      aria-hidden="true"
    >
      {/* Dark foliage leaves */}
      <ellipse
        cx="135"
        cy="42"
        rx="26"
        ry="10"
        transform="rotate(-24 135 42)"
        fill="#1E352B"
      />
      <ellipse
        cx="168"
        cy="78"
        rx="28"
        ry="10"
        transform="rotate(18 168 78)"
        fill="#244D3B"
      />
      <ellipse
        cx="45"
        cy="148"
        rx="28"
        ry="10"
        transform="rotate(68 45 148)"
        fill="#1E352B"
      />
      <ellipse
        cx="84"
        cy="176"
        rx="24"
        ry="9"
        transform="rotate(35 84 176)"
        fill="#244D3B"
      />

      {/* Primary deep burgundy rose */}
      <circle cx="82" cy="76" r="34" fill="#631526" />
      <circle cx="82" cy="76" r="25" fill="#7D1D32" />
      <path
        d="M66 74C66 64 76 58 85 62C94 66 96 77 90 85C84 92 71 91 67 82"
        stroke="#A6324B"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M75 74C76 69 83 68 86 72C89 76 86 82 81 82"
        stroke="#C6A15B"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Secondary rose */}
      <circle cx="48" cy="118" r="24" fill="#581120" />
      <circle cx="48" cy="118" r="16" fill="#74192D" />
      <path
        d="M39 116C41 110 49 109 53 114C56 118 53 124 47 124"
        stroke="#9F2E46"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Small bud */}
      <circle cx="122" cy="54" r="14" fill="#6B1729" />
      <circle cx="122" cy="54" r="8" fill="#892238" />

      {/* Delicate white baby's breath clusters */}
      <g fill="#FAF7F0" opacity="0.92">
        <circle cx="126" cy="26" r="3.5" />
        <circle cx="136" cy="22" r="2.8" />
        <circle cx="144" cy="30" r="3.2" />
        <circle cx="156" cy="44" r="3.5" />
        <circle cx="166" cy="40" r="2.5" />
        <circle cx="174" cy="52" r="3.2" />
        <circle cx="186" cy="64" r="3" />
        <circle cx="194" cy="76" r="2.6" />
        <circle cx="116" cy="94" r="3.2" />
        <circle cx="126" cy="100" r="2.6" />
        <circle cx="112" cy="106" r="2.8" />
        <circle cx="24" cy="148" r="3.2" />
        <circle cx="20" cy="160" r="2.8" />
        <circle cx="30" cy="168" r="3.4" />
        <circle cx="66" cy="156" r="3" />
        <circle cx="76" cy="162" r="2.5" />
        <circle cx="96" cy="192" r="3" />
        <circle cx="108" cy="198" r="2.5" />
      </g>
    </motion.svg>
  );
}

export function GoldDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 my-3 ${className}`} aria-hidden="true">
      <span className="h-[1px] w-14 sm:w-20 bg-gradient-to-l from-[#C6A15B] to-transparent" />
      <span className="w-2 h-2 rotate-45 border border-[#C6A15B] bg-[#C6A15B]/30" />
      <span className="h-[1px] w-14 sm:w-20 bg-gradient-to-r from-[#C6A15B] to-transparent" />
    </div>
  );
}

export function FloatingPetals() {
  const dots = [
    { top: '14%', right: '12%', size: 7, delay: 0 },
    { top: '34%', left: '10%', size: 6, delay: 1.1 },
    { top: '68%', right: '14%', size: 8, delay: 2.2 },
    { top: '82%', left: '16%', size: 6, delay: 0.6 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {dots.map((dot, index) => (
        <motion.span
          key={index}
          style={{
            top: dot.top,
            left: dot.left,
            right: dot.right,
            width: dot.size,
            height: dot.size,
          }}
          className="absolute rounded-full bg-[#C6A15B]/30"
          animate={{
            y: [0, -14, 0],
            opacity: [0.25, 0.7, 0.25],
          }}
          transition={{
            duration: 5 + index,
            repeat: Infinity,
            delay: dot.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}