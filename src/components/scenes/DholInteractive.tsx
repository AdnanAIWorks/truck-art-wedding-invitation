import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { weddingConfig } from '../../config/weddingConfig';
import { audioManager } from '../../utils/audioManager';
import { SceneVideoBackground } from '../common/SceneVideoBackground';
import { Sparkles, Heart, CheckCircle2 } from 'lucide-react';

interface DholInteractiveProps {
  onRevealed?: () => void;
  videoSrc?: string;
  isUnlocked?: boolean;
  isActive?: boolean;
}

export const DholInteractive: React.FC<DholInteractiveProps> = ({
  onRevealed,
  videoSrc = weddingConfig.media.videoScenes.scene07Dhol,
  isUnlocked = false,
  isActive = true,
}) => {
  const [tapCount, setTapCount] = useState(isUnlocked ? 3 : 0);
  const [isVibrating, setIsVibrating] = useState(false);
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const triggerGrandFinaleConfetti = () => {
    const end = Date.now() + 2500;
    const colors = ['#F4B41A', '#D81B60', '#00A896', '#FF6F00', '#FFF8E7', '#E5A93C'];

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const handleDholTap = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();

    if (tapCount >= 3) return;

    const newTap = tapCount + 1;
    setTapCount(newTap);
    setIsVibrating(true);
    setTimeout(() => setIsVibrating(false), 300);

    // Play crisp acoustic Dhol hit through persistent AudioManager
    audioManager.playDholHit(newTap === 1 ? 1 : newTap === 2 ? 1.3 : 1.6);

    // Ripple visual effect at tap location
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0]?.clientX ?? rect.width / 2 : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0]?.clientY ?? rect.height / 2 : (e as React.MouseEvent).clientY;

    setRipples((prev) => [
      ...prev,
      { id: Date.now(), x: clientX - rect.left, y: clientY - rect.top },
    ]);

    if (newTap === 3) {
      triggerGrandFinaleConfetti();
      onRevealed?.();
    }
  };

  const handleInstantReveal = (e: React.MouseEvent) => {
    e.stopPropagation();
    setTapCount(3);
    audioManager.playDholHit(1.5);
    triggerGrandFinaleConfetti();
    onRevealed?.();
  };

  return (
    <div
      onClick={handleDholTap}
      className={`relative w-full h-full flex flex-col justify-between p-4 sm:p-6 overflow-hidden select-none cursor-pointer ${
        isVibrating ? 'scale-[1.02]' : ''
      } transition-transform duration-200`}
    >
      {/* 100% Full-Screen Prominent Google Flow Video (Drum Bouncing With Musical Notes) */}
      <SceneVideoBackground videoSrc={videoSrc} isActive={isActive} />

      {/* Ripple Rings on Tap */}
      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          className="absolute rounded-full pointer-events-none animate-ping bg-amber-400/40 border-2 border-amber-300 z-30"
          style={{
            left: ripple.x - 50,
            top: ripple.y - 50,
            width: 100,
            height: 100,
          }}
        />
      ))}

      {/* TOP: Interactive Prompt */}
      <div className="relative z-20 w-full max-w-sm mx-auto text-center pt-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 border border-amber-400/50 text-amber-300 text-[10px] uppercase tracking-widest font-bold backdrop-blur-md mb-2 shadow-lg">
          <Sparkles className="w-3.5 h-3.5" />
          Interactive Dhol Experience
        </div>
        <h3 className="font-urdu-title text-2xl sm:text-3xl text-amber-300 font-bold drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
          {weddingConfig.messages.dholPromptUrdu}
        </h3>
        <p className="font-serif-royal text-xs sm:text-sm text-white drop-shadow font-semibold">
          {weddingConfig.messages.dholPromptEn}
        </p>

        {/* 3 Step Tap Counter Badges */}
        <div className="flex items-center justify-center gap-2.5 mt-3">
          {[1, 2, 3].map((step) => (
            <div
              key={step}
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 ${
                tapCount >= step
                  ? 'bg-amber-400 text-stone-950 shadow-[0_0_12px_rgba(255,215,0,0.9)] scale-110'
                  : 'bg-black/60 border border-amber-400/40 text-amber-200/80 backdrop-blur-md'
              }`}
            >
              {tapCount >= step ? <CheckCircle2 className="w-4 h-4 text-stone-950" /> : `Tap ${step}`}
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM: Grand Wedding Day Reveal Card (Shows upon 3 taps) */}
      <div className="relative z-20 w-full max-w-sm sm:max-w-md mx-auto pb-4">
        {tapCount >= 3 ? (
          <div className="rounded-2xl p-4 sm:p-5 bg-black/85 backdrop-blur-lg border-2 border-amber-400 text-center shadow-[0_20px_50px_rgba(0,0,0,0.9)] animate-fadeIn">
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-amber-300 font-bold mb-1">
              <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
              {weddingConfig.messages.dholRevealTitleEn}
            </div>

            <h2 className="font-urdu-title text-3xl sm:text-4xl text-amber-300 font-bold mb-1">
              {weddingConfig.weddingDay.dateUrdu}
            </h2>

            <div className="font-serif-royal text-xl sm:text-2xl font-black text-white mb-1">
              {weddingConfig.weddingDay.dateEn}
            </div>

            <p className="text-xs text-amber-100 font-medium">
              {weddingConfig.weddingDay.venueEn}
            </p>

            <div className="mt-2 text-[10px] text-amber-300 font-bold uppercase tracking-wider">
              {weddingConfig.weddingDay.timeEn} • {weddingConfig.weddingDay.cityEn}
            </div>
          </div>
        ) : (
          <div className="text-center">
            <button
              onClick={handleInstantReveal}
              type="button"
              className="text-xs text-amber-300/90 hover:text-amber-200 underline underline-offset-4 cursor-pointer bg-black/60 px-4 py-1.5 rounded-full border border-amber-400/40 backdrop-blur-md"
            >
              Skip tapping & reveal wedding date directly →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
