import React from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { SceneVideoBackground } from '../common/SceneVideoBackground';
import { Sparkles } from 'lucide-react';

interface JourneySceneProps {
  videoSrc?: string;
  isActive?: boolean;
}

export const JourneyScene: React.FC<JourneySceneProps> = ({
  videoSrc = weddingConfig.media.videoScenes.scene02Journey,
  isActive = true,
}) => {
  return (
    <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6 overflow-hidden select-none">
      {/* 100% Full-Screen Prominent Google Flow Video */}
      <SceneVideoBackground videoSrc={videoSrc} isActive={isActive} />

      {/* TOP: Floating Scene Indicator */}
      <div className="relative z-20 w-full max-w-sm mx-auto flex items-center justify-between pt-2">
        <span className="font-plate text-[10px] tracking-widest text-amber-300 font-bold bg-black/60 px-3 py-1 rounded-full border border-amber-400/50 backdrop-blur-md">
          SCENE 02 • THE JOURNEY
        </span>
        <span className="text-[11px] text-amber-200/90 font-medium tracking-wide flex items-center gap-1.5 bg-black/60 px-3 py-1 rounded-full border border-amber-400/30 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          The Truck Embarks
        </span>
      </div>

      {/* BOTTOM: Minimal Floating Cinematic Caption (Leaves 85% of Video Completely Open) */}
      <div className="relative z-20 w-full max-w-sm sm:max-w-md mx-auto pb-4 text-center">
        <div className="p-4 rounded-2xl bg-black/75 backdrop-blur-md border border-amber-400/70 shadow-[0_15px_35px_rgba(0,0,0,0.85)]">
          <div className="font-urdu-title text-2xl sm:text-3xl text-amber-300 font-bold mb-1 drop-shadow-md">
            {weddingConfig.messages.journeyIntroUrdu}
          </div>
          <p className="font-serif-royal text-sm sm:text-base text-white font-semibold leading-relaxed">
            &ldquo;{weddingConfig.messages.journeyIntroEn}&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
};
