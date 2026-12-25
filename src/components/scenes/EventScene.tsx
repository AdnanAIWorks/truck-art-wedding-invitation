import React from 'react';
import type { EventDetail } from '../../config/weddingConfig';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import { SceneVideoBackground } from '../common/SceneVideoBackground';

interface EventSceneProps {
  event: EventDetail;
  sceneNumber: string;
  videoSrc: string;
  isActive?: boolean;
}

export const EventScene: React.FC<EventSceneProps> = ({
  event,
  sceneNumber,
  videoSrc,
  isActive = true,
}) => {
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6 overflow-hidden select-none">
      {/* 100% Full-Screen Prominent Google Flow Video */}
      <SceneVideoBackground videoSrc={videoSrc} isActive={isActive} />

      {/* TOP: Floating Scene Pill & Tag */}
      <div className="relative z-20 w-full max-w-sm mx-auto flex items-center justify-between pt-2">
        <span className="font-plate text-[10px] tracking-widest text-amber-300 font-bold bg-black/65 px-3 py-1 rounded-full border border-amber-400/50 backdrop-blur-md">
          SCENE {sceneNumber}
        </span>
        <span className="text-[11px] text-amber-200/90 font-medium tracking-wide flex items-center gap-1.5 bg-black/65 px-3 py-1 rounded-full border border-amber-400/30 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          {event.themeTag}
        </span>
      </div>

      {/* BOTTOM: Sleek Floating Lower-Third Card (Preserving 75%+ of Central Video Unobstructed) */}
      <div className="relative z-20 w-full max-w-sm sm:max-w-md mx-auto pb-4">
        <div className="rounded-2xl p-4 sm:p-5 bg-black/80 backdrop-blur-lg border-2 border-amber-400 shadow-[0_20px_50px_rgba(0,0,0,0.9)] text-center relative overflow-hidden">
          
          {/* Top Chamak Thin Accent Line */}
          <div className="absolute inset-x-0 top-0 h-1 chamak-patti-thin" />

          {/* Event Title in Urdu and English */}
          <div className="flex items-baseline justify-center gap-2 mb-1">
            <span className="font-urdu-title text-3xl sm:text-4xl font-bold text-amber-300 drop-shadow-md">
              {event.titleUrdu}
            </span>
            <span className="font-serif-royal text-xl sm:text-2xl font-extrabold text-white tracking-wide">
              • {event.titleEn}
            </span>
          </div>

          <p className="text-[11px] text-amber-100/80 italic mb-3 font-medium">
            &ldquo;{event.descriptionEn}&rdquo;
          </p>

          {/* Compact Info Badges Grid */}
          <div className="grid grid-cols-1 gap-1.5 text-left text-xs">
            <div className="flex items-center gap-2.5 bg-white/5 px-2.5 py-1.5 rounded-lg border border-amber-400/20">
              <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <div className="flex items-baseline gap-2 truncate">
                <span className="font-bold text-white font-serif-royal">{event.dateEn}</span>
                <span className="text-amber-300 font-urdu text-[11px]">{event.dateUrdu}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 bg-white/5 px-2.5 py-1.5 rounded-lg border border-amber-400/20">
              <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="font-bold text-white">{event.timeEn}</span>
            </div>

            <div className="flex items-center gap-2.5 bg-white/5 px-2.5 py-1.5 rounded-lg border border-amber-400/20">
              <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              <span className="text-amber-100 font-medium truncate">{event.venueEn}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
