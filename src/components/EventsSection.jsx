import React from 'react';
import { motion } from 'framer-motion';
import {
  FaUtensils,
  FaRing,
  FaGlassCheers,
  FaCalendarAlt,
  FaCalendarPlus,
  FaClock,
  FaMapMarkerAlt,
  FaDownload,
} from 'react-icons/fa';
import { weddingData } from '../data/weddingData';
import { GoldDivider } from './OrnamentalMotifs';

const iconMap = {
  dinner: FaUtensils,
  rings: FaRing,
  celebration: FaGlassCheers,
};

// الجمعة 4 ديسمبر 2026 من 8 مساءً إلى 11 مساءً بتوقيت مصر (UTC+2)
// 20:00 EET = 18:00 UTC | 23:00 EET = 21:00 UTC
const GOOGLE_START_UTC = '20261204T180000Z';
const GOOGLE_END_UTC = '20261204T210000Z';

function buildGoogleCalendarUrl(event) {
  const coupleTitle =
    weddingData.couple?.groomShort && weddingData.couple?.brideShort
      ? `${event.title} — ${weddingData.couple.groomShort} & ${weddingData.couple.brideShort}`
      : event.title;

  const locationText = event.location || 'قاعة ريتاج – بسيباط – طريق شرشابة – مدخل ميت النور';
  const detailsText = `نتشرف بحضوركم ومشاركتنا فرحتنا يوم الجمعة 4 ديسمبر 2026 (${event.time || 'من الساعة 8 مساءً إلى 11 مساءً'}) في ${locationText}.`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: coupleTitle,
    dates: `${GOOGLE_START_UTC}/${GOOGLE_END_UTC}`,
    details: detailsText,
    location: locationText,
    ctz: 'Africa/Cairo',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function downloadIcsInvite(event) {
  const coupleTitle =
    weddingData.couple?.groomShort && weddingData.couple?.brideShort
      ? `${event.title} — ${weddingData.couple.groomShort} & ${weddingData.couple.brideShort}`
      : event.title;

  const locationText = (
    event.location || 'قاعة ريتاج – بسيباط – طريق شرشابة – مدخل ميت النور'
  ).replace(/,/g, '\\,');

  const descriptionText =
    `نتشرف بحضوركم ومشاركتنا فرحتنا يوم الجمعة 4 ديسمبر 2026 (${event.time || 'من الساعة 8 مساءً إلى 11 مساءً'}).`.replace(
      /,/g,
      '\\,'
    );

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SabrySaleh//WeddingInvitation//AR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:wedding-kareem-rawan-20261204@sabrysaleh.invite`,
    `DTSTAMP:20261202T180000Z`,
    `DTSTART:${GOOGLE_START_UTC}`,
    `DTEND:${GOOGLE_END_UTC}`,
    `SUMMARY:${coupleTitle}`,
    `DESCRIPTION:${descriptionText}`,
    `LOCATION:${locationText}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'wedding-kareem-rawan-2026-12-04.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function EventsSection() {
  return (
    <section id="events" className="relative z-10 py-14 sm:py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-12"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#E6C78A]/85 mb-2">
            الجمعة 4 ديسمبر 2026
          </p>
          <h2 className="font-amiri text-3xl sm:text-4xl md:text-5xl font-bold text-[#E6C78A]">
            ميعاد الفرح
          </h2>
          <GoldDivider />
        </motion.div>

        <div className="mx-auto max-w-2xl space-y-6">
          {weddingData.events.map((event, index) => {
            const IconComponent = iconMap[event.icon] || FaCalendarAlt;
            const isMainWedding = event.id === 'wedding';
            const googleCalUrl = buildGoogleCalendarUrl(event);

            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.14 }}
                whileHover={{ y: -4 }}
                className={`relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#531D2B]/95 via-[#421521]/95 to-[#310E17]/95 p-6 sm:p-9 text-center card-shadow-lux transition-all duration-300 ${
                  isMainWedding
                    ? 'border-2 border-[#C6A15B] ring-2 ring-[#C6A15B]/25'
                    : 'border border-[#C6A15B]/65'
                }`}
              >
                {/* إطار ذهبي داخلي رفيع ولمسة إضاءة علوية */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#E6C78A]/20"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 left-1/2 h-44 w-72 -translate-x-1/2 rounded-full bg-[#C6A15B]/15 blur-2xl"
                />

                <div className="relative z-10">
                  {/* شارة ملكية صغيرة أعلى الكارت */}
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/45 bg-[#290C13]/85 px-4 py-1 text-xs font-semibold text-[#E6C78A]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E6C78A]" />
                    <span>ليلة العمر</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E6C78A]" />
                  </div>

                  {/* أيقونة الفعالية في هالة ذهبية */}
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#C6A15B] bg-[#2D0D15] text-[#E6C78A] shadow-[0_0_24px_rgba(198,161,91,0.22)]">
                    <IconComponent className="text-2xl" />
                  </div>

                  <h3 className="font-amiri text-2xl sm:text-4xl font-bold text-[#FAF7F0] mb-3">
                    {event.title}
                  </h3>

                  <div className="mx-auto mb-6 h-[1px] w-24 bg-gradient-to-r from-transparent via-[#C6A15B] to-transparent" />

                  {/* تفاصيل التاريخ والوقت والمكان في صفوف أنيقة وواضحة */}
                  <div className="space-y-3 text-right">
                    <div className="flex items-center gap-3.5 rounded-2xl border border-[#C6A15B]/25 bg-[#290C13]/65 px-4 py-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C6A15B]/15 text-[#E6C78A]">
                        <FaCalendarAlt className="text-base" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-medium text-[#E6C78A]/75">
                          التاريخ
                        </p>
                        <p className="text-sm sm:text-base font-bold text-[#FAF7F0]">
                          {event.date}
                        </p>
                      </div>
                    </div>

                    {event.time && (
                      <div className="flex items-center gap-3.5 rounded-2xl border border-[#C6A15B]/25 bg-[#290C13]/65 px-4 py-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C6A15B]/15 text-[#E6C78A]">
                          <FaClock className="text-base" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-medium text-[#E6C78A]/75">
                            الساعة
                          </p>
                          <p className="text-sm sm:text-base font-bold text-[#FAF7F0]">
                            {event.time}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-3.5 rounded-2xl border border-[#C6A15B]/25 bg-[#290C13]/65 px-4 py-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C6A15B]/15 text-[#E6C78A]">
                        <FaMapMarkerAlt className="text-base" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-medium text-[#E6C78A]/75">
                          المكان
                        </p>
                        <p className="text-sm sm:text-base font-bold text-[#FAF7F0]">
                          {event.location}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* أزرار إضافة الموعد إلى التقويم */}
                  <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={googleCalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#C6A15B] via-[#D8B876] to-[#C6A15B] px-6 py-3 text-sm font-bold text-[#290C13] shadow-[0_8px_20px_rgba(198,161,91,0.28)] transition-all duration-300 hover:brightness-105 active:scale-[0.98]"
                    >
                      <FaCalendarPlus className="text-base shrink-0" />
                      <span>أضف الموعد للتقويم</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => downloadIcsInvite(event)}
                      aria-label="تحميل ملف التقويم للآيفون والأندرويد"
                      className="inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C6A15B]/65 bg-[#290C13]/80 px-5 py-3 text-xs sm:text-sm font-semibold text-[#E6C78A] transition-all duration-300 hover:border-[#E6C78A] hover:bg-[#3A111B] active:scale-[0.98]"
                    >
                      <FaDownload className="text-xs shrink-0" />
                      <span>ملف تقويم (.ics)</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}