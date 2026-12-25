import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { weddingConfig } from '../../config/weddingConfig';
import { SceneVideoBackground } from '../common/SceneVideoBackground';
import { Sparkles, Phone, Mail, RotateCcw, Calendar, MapPin } from 'lucide-react';

interface GrandFinaleSceneProps {
  onReplay?: () => void;
  videoSrc?: string;
  isActive?: boolean;
}

export const GrandFinaleScene: React.FC<GrandFinaleSceneProps> = ({
  onReplay,
  videoSrc = weddingConfig.media.videoScenes.scene09Finale,
  isActive = true,
}) => {
  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(() => {
        confetti({
          particleCount: 70,
          spread: 90,
          origin: { y: 0.6 },
          colors: ['#F4B41A', '#D81B60', '#00A896', '#FF6F00', '#FFD700', '#FFF8E7'],
        });
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isActive]);

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6 overflow-hidden select-none">
      {/* 100% Full-Screen Prominent Google Flow Video (Grand Finale Fireworks Illumination) */}
      <SceneVideoBackground videoSrc={videoSrc} isActive={isActive} />

      {/* TOP: Header Pill */}
      <div className="relative z-20 w-full max-w-sm mx-auto flex items-center justify-between pt-2">
        <span className="font-plate text-[10px] tracking-widest text-amber-300 font-bold bg-black/60 px-3 py-1 rounded-full border border-amber-400/50 backdrop-blur-md">
          SCENE 09 • THE GRAND FINALE
        </span>
        <span className="text-[11px] text-amber-200/90 font-medium tracking-wide flex items-center gap-1.5 bg-black/60 px-3 py-1 rounded-full border border-amber-400/30 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Celebration Climax
        </span>
      </div>

      {/* BOTTOM: Floating Wedding Invitation & RSVP Card */}
      <div className="relative z-20 w-full max-w-sm sm:max-w-md mx-auto pb-4">
        <div className="rounded-2xl p-4 sm:p-5 bg-black/85 backdrop-blur-lg border-2 border-amber-400 shadow-[0_20px_50px_rgba(0,0,0,0.9)] text-center relative overflow-hidden">
          
          <div className="absolute inset-x-0 top-0 h-1 chamak-patti-border" />

          {/* Families Invitation Header */}
          <div className="font-urdu-title text-base sm:text-lg text-amber-300 font-bold mb-0.5">
            {weddingConfig.messages.finaleInvitationUrdu}
          </div>
          <p className="font-serif-royal text-[10px] text-amber-200 uppercase tracking-wider mb-2 font-semibold">
            {weddingConfig.messages.finaleInvitationEn}
          </p>

          {/* Couple Names */}
          <div className="py-1.5 border-y border-amber-400/30 my-1">
            <div className="font-serif-royal text-2xl sm:text-3xl font-black text-white">
              {weddingConfig.couple.brideNameEn}{' '}
              <span className="text-rose-400 font-display-ornate">&</span>{' '}
              {weddingConfig.couple.groomNameEn}
            </div>
            <div className="font-urdu-title text-2xl text-amber-300 font-bold mt-0.5">
              {weddingConfig.couple.brideNameUrdu} اور {weddingConfig.couple.groomNameUrdu}
            </div>
          </div>

          {/* Date & Venue Recap */}
          <div className="flex flex-col gap-1 my-2 text-xs">
            <div className="flex items-center justify-center gap-2 font-bold text-amber-300">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>{weddingConfig.weddingDay.dateEn}</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-[11px] text-amber-100/90 truncate">
              <MapPin className="w-3 h-3 text-rose-400" />
              <span>{weddingConfig.weddingDay.venueEn}</span>
            </div>
          </div>

          {/* Compact RSVP Box */}
          <div className="p-2.5 rounded-xl bg-white/5 border border-amber-400/30 text-left my-2 text-xs">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-plate text-[10px] text-amber-300 font-bold tracking-widest">
                RSVP • جوابِ دعوت
              </span>
              <span className="text-[9px] text-amber-200/80">
                {weddingConfig.rsvp.deadlineEn}
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-amber-100">
              <span className="flex items-center gap-1.5">
                <Phone className="w-3 h-3 text-amber-400" />
                {weddingConfig.rsvp.contactPersons[0]}
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="w-3 h-3 text-amber-400" />
                {weddingConfig.rsvp.email}
              </span>
            </div>
          </div>

          {/* Replay Button */}
          <div className="mt-3 flex justify-center">
            <button
              onClick={onReplay}
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-stone-950 font-bold text-xs uppercase tracking-widest shadow-[0_0_15px_rgba(244,180,26,0.6)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-stone-950" />
              Replay Wedding Film
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
