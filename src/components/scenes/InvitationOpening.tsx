import React, { useState } from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { audioManager } from '../../utils/audioManager';
import { SceneVideoBackground } from '../common/SceneVideoBackground';
import { ChevronUp, Sparkles, Volume2 } from 'lucide-react';

interface InvitationOpeningProps {
  onOpen: () => void;
  isOpen?: boolean;
  isActive?: boolean;
  videoSrc?: string;
}

export const InvitationOpening: React.FC<InvitationOpeningProps> = ({
  onOpen,
  isOpen = false,
  isActive = true,
  videoSrc = weddingConfig.media.videoScenes.scene01Opening,
}) => {
  const [opened, setOpened] = useState(isOpen);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    // Explicitly start audio inside this direct user gesture
    audioManager.play();
    onOpen();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartY(e.touches[0].clientY);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY !== null) {
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (deltaY > 30) {
        handleOpen();
      }
      setTouchStartY(null);
    }
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6 overflow-hidden select-none"
    >
      {/* 100% Full-Screen Prominent Google Flow Video */}
      <SceneVideoBackground videoSrc={videoSrc} isActive={isActive} />

      {/* TOP: Floating Bismillah Calligraphy Badge */}
      <div className="relative z-20 w-full flex justify-center pt-2">
        <div className="px-5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-amber-400/60 shadow-lg text-center">
          <span className="font-urdu-title text-base sm:text-lg text-amber-300 font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            {weddingConfig.messages.bismillahUrdu}
          </span>
        </div>
      </div>

      {/* BOTTOM FLOATING CONTROLS: Pre-open Prompt or Post-open Couple Reveal */}
      <div className="relative z-20 w-full max-w-sm sm:max-w-md mx-auto pb-4">
        {!opened ? (
          /* PRE-OPEN STATE: Sleek Tap to Begin Experience */
          <div
            onClick={handleOpen}
            className="w-full cursor-pointer p-4 rounded-2xl bg-black/75 backdrop-blur-md border-2 border-amber-400 shadow-[0_15px_40px_rgba(0,0,0,0.9)] text-center transition-transform active:scale-95 hover:scale-[1.01]"
          >
            <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-amber-300 font-bold mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              Pakistani Truck Art Wedding Invitation
            </div>

            <h2 className="font-serif-royal text-2xl sm:text-3xl font-extrabold text-white tracking-wide mb-1">
              YOU&apos;RE INVITED
            </h2>

            <div className="font-urdu-title text-xl text-amber-300 font-bold mb-3">
              دعوتِ مسرت و نکاح
            </div>

            {/* Glowing Pulsing CTA Button */}
            <div className="py-2.5 px-4 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-stone-950 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(244,180,26,0.7)] animate-pulse">
              <Volume2 className="w-4 h-4 text-stone-950" />
              Tap to Begin Experience & Play Music
            </div>

            <div className="flex items-center justify-center gap-1 text-[11px] text-amber-200/80 mt-2">
              <ChevronUp className="w-3.5 h-3.5 animate-bounce" />
              <span>Or Swipe Up to Open</span>
            </div>
          </div>
        ) : (
          /* POST-OPEN STATE: Sleek Lower-Third Couple Reveal */
          <div className="w-full p-4 sm:p-5 rounded-2xl bg-black/75 backdrop-blur-md border-2 border-amber-400 shadow-[0_15px_40px_rgba(0,0,0,0.9)] text-center animate-fadeIn">
            <div className="text-[11px] uppercase tracking-widest text-amber-300 font-bold mb-1">
              {weddingConfig.messages.celebrationOfLoveEn}
            </div>

            <div className="font-urdu-title text-base text-amber-200 font-bold mb-2">
              {weddingConfig.messages.celebrationOfLoveUrdu}
            </div>

            {/* Couple Names */}
            <div className="py-2 border-y border-amber-400/40 my-1">
              <div className="font-serif-royal text-2xl sm:text-3xl font-black text-white">
                {weddingConfig.couple.brideNameEn}{' '}
                <span className="text-rose-400 font-display-ornate">&</span>{' '}
                {weddingConfig.couple.groomNameEn}
              </div>
              <div className="font-urdu-title text-2xl sm:text-3xl text-amber-300 font-bold mt-0.5">
                {weddingConfig.couple.brideNameUrdu} اور {weddingConfig.couple.groomNameUrdu}
              </div>
            </div>

            <p className="text-[11px] text-amber-100/90 mt-2 font-medium">
              Scroll down to begin the celebratory journey ↓
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
