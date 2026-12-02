import React, { useEffect, useRef, useState } from 'react';
import { FaMusic, FaPause } from 'react-icons/fa';
import { weddingData } from '../data/weddingData';

export default function MusicPlayer({ shouldStart }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const attemptPlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      audio.volume = 0.5;
      if (audio.readyState === 0) {
        audio.load();
      }
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    if (!shouldStart) return;
    attemptPlay();
  }, [shouldStart]);

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    await attemptPlay();
  };

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-2">
      <audio
        ref={audioRef}
        src={weddingData.audio.src}
        loop
        preload="auto"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />

      <button
        type="button"
        onClick={toggleAudio}
        aria-label={isPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}
        className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#C6A15B] hover:bg-[#D4B26E] text-[#2B0E15] font-bold shadow-lg text-xs sm:text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#FAF7F0]"
      >
        <span className="w-7 h-7 rounded-full bg-[#2B0E15]/15 flex items-center justify-center">
          {isPlaying ? <FaPause /> : <FaMusic />}
        </span>
        {/* <span>{isPlaying ? 'إيقاف الموسيقى' : 'تشغيل الموسيقى'}</span> */}
      </button>
    </div>
  );
}