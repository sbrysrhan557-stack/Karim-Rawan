import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import { GoldDivider } from './OrnamentalMotifs';

function calculateRemainingTime(targetDateString) {
  const target = new Date(targetDateString).getTime();
  const diff = target - Date.now();

  if (Number.isNaN(target) || diff <= 0) {
    return { isFinished: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    isFinished: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState(() =>
    calculateRemainingTime(weddingData.weddingDateISO)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateRemainingTime(weddingData.weddingDateISO));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'يوم', value: timeLeft.days },
    { label: 'ساعة', value: timeLeft.hours },
    { label: 'دقيقة', value: timeLeft.minutes },
    { label: 'ثانية', value: timeLeft.seconds },
  ];

  return (
    <section id="countdown" className="relative z-10 py-12 sm:py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="font-amiri text-3xl sm:text-4xl font-bold text-[#E6C78A]">
          العد التنازلي لليلة الزفاف
        </h2>
        <GoldDivider />

        {timeLeft.isFinished ? (
          <div className="mt-8 rounded-2xl bg-[#481824] border border-[#C6A15B] p-8 card-shadow-lux">
            <p className="font-amiri text-2xl sm:text-3xl font-bold text-[#FAF7F0]">
              اليوم نحتفل معاً بأجمل ليالي العمر — بارك الله لهما وبارك عليهما
            </p>
          </div>
        ) : (
          <div
            className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5 max-w-2xl mx-auto"
            dir="rtl"
          >
            {units.map((unit, idx) => (
              <div
                key={unit.label}
                className="relative rounded-2xl bg-[#481824]/90 border border-[#C6A15B]/75 py-5 px-3 flex flex-col items-center justify-center card-shadow-lux"
              >
                {idx > 0 && (
                  <span
                    className="hidden sm:block h-8 w-[1px] bg-[#C6A15B]/35 absolute -right-2.5"
                    aria-hidden="true"
                  />
                )}
                <span className="font-amiri text-4xl sm:text-5xl font-bold text-[#FAF7F0] tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="mt-1.5 text-sm font-semibold text-[#E6C78A]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}