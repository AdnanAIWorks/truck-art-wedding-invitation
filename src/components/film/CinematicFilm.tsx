import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig } from '../../config/weddingConfig';
import { InvitationOpening } from '../scenes/InvitationOpening';
import { JourneyScene } from '../scenes/JourneyScene';
import { EventScene } from '../scenes/EventScene';
import { DholInteractive } from '../scenes/DholInteractive';
import { TruckNumberPlate } from '../scenes/TruckNumberPlate';
import { GrandFinaleScene } from '../scenes/GrandFinaleScene';
import { AudioPlayerWidget } from '../common/AudioPlayerWidget';
import { audioManager } from '../../utils/audioManager';
import { ChevronDown, ChevronUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const SCENE_NAMES = [
  'Invitation',
  'The Journey',
  'Dholki',
  'Mayun',
  'Mehndi',
  'Barat',
  'Play Dhol',
  'Countdown',
  'Grand Finale',
];

export const CinematicFilm: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);
  const [hasOpenedInvitation, setHasOpenedInvitation] = useState(false);
  const totalScenes = 9;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      // Pinned ScrollTrigger Timeline
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        onUpdate: (self) => {
          const progress = self.progress;
          const targetIndex = Math.min(
            totalScenes - 1,
            Math.floor(progress * totalScenes)
          );
          setCurrentSceneIndex(targetIndex);
        },
      });
    }, container);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [totalScenes]);

  const handleOpenInvitation = () => {
    setHasOpenedInvitation(true);
    audioManager.play();
    setTimeout(() => {
      scrollToScene(1);
    }, 1200);
  };

  const scrollToScene = (index: number) => {
    if (!containerRef.current) return;
    const totalHeight = containerRef.current.offsetHeight - window.innerHeight;
    const targetScroll = (index / (totalScenes - 1)) * totalHeight;
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth',
    });
  };

  const handleNextScene = () => {
    if (currentSceneIndex < totalScenes - 1) {
      scrollToScene(currentSceneIndex + 1);
    }
  };

  const handlePrevScene = () => {
    if (currentSceneIndex > 0) {
      scrollToScene(currentSceneIndex - 1);
    }
  };

  return (
    <div className="relative w-full bg-[#051612]">
      {/* Persistent Luxury Music Control Widget */}
      <AudioPlayerWidget />

      {/* Pinned Cinematic Screen (Mobile First 9:16 Centered Frame on Desktop) */}
      <div
        ref={viewportRef}
        className="fixed inset-0 z-30 flex items-center justify-center pointer-events-none"
      >
        <div className="relative w-full h-full max-w-[460px] aspect-[9/16] bg-[#051612] sm:border-x sm:border-amber-400/30 sm:shadow-[0_0_80px_rgba(0,0,0,0.9)] overflow-hidden pointer-events-auto">
          
          {/* Subtle Chamak Borders */}
          <div className="absolute inset-x-0 top-0 h-1 chamak-patti-thin z-40" />
          <div className="absolute inset-x-0 bottom-0 h-1 chamak-patti-thin z-40" />

          {/* 9 SCENES STACK WITH SMOOTH OPACITY & TRANSFORM TRANSITION */}
          <div className="relative w-full h-full overflow-hidden">
            {/* Scene 01: Magical Invitation Opening */}
            <div
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                currentSceneIndex === 0
                  ? 'opacity-100 scale-100 pointer-events-auto z-20'
                  : 'opacity-0 scale-95 pointer-events-none z-10'
              }`}
            >
              <InvitationOpening
                onOpen={handleOpenInvitation}
                isOpen={hasOpenedInvitation}
                isActive={currentSceneIndex === 0}
                videoSrc={weddingConfig.media.videoScenes.scene01Opening}
              />
            </div>

            {/* Scene 02: The Journey Begins */}
            <div
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                currentSceneIndex === 1
                  ? 'opacity-100 scale-100 pointer-events-auto z-20'
                  : 'opacity-0 scale-95 pointer-events-none z-10'
              }`}
            >
              <JourneyScene
                isActive={currentSceneIndex === 1}
                videoSrc={weddingConfig.media.videoScenes.scene02Journey}
              />
            </div>

            {/* Scene 03: Dholki Celebration */}
            <div
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                currentSceneIndex === 2
                  ? 'opacity-100 scale-100 pointer-events-auto z-20'
                  : 'opacity-0 scale-95 pointer-events-none z-10'
              }`}
            >
              <EventScene
                event={weddingConfig.events.dholki}
                sceneNumber="03"
                isActive={currentSceneIndex === 2}
                videoSrc={weddingConfig.media.videoScenes.scene03Dholki}
              />
            </div>

            {/* Scene 04: Mayun Celebration */}
            <div
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                currentSceneIndex === 3
                  ? 'opacity-100 scale-100 pointer-events-auto z-20'
                  : 'opacity-0 scale-95 pointer-events-none z-10'
              }`}
            >
              <EventScene
                event={weddingConfig.events.mayun}
                sceneNumber="04"
                isActive={currentSceneIndex === 3}
                videoSrc={weddingConfig.media.videoScenes.scene04Mayun}
              />
            </div>

            {/* Scene 05: Mehndi Celebration */}
            <div
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                currentSceneIndex === 4
                  ? 'opacity-100 scale-100 pointer-events-auto z-20'
                  : 'opacity-0 scale-95 pointer-events-none z-10'
              }`}
            >
              <EventScene
                event={weddingConfig.events.mehndi}
                sceneNumber="05"
                isActive={currentSceneIndex === 4}
                videoSrc={weddingConfig.media.videoScenes.scene05Mehndi}
              />
            </div>

            {/* Scene 06: Barat: The Royal Wedding Entrance */}
            <div
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                currentSceneIndex === 5
                  ? 'opacity-100 scale-100 pointer-events-auto z-20'
                  : 'opacity-0 scale-95 pointer-events-none z-10'
              }`}
            >
              <EventScene
                event={weddingConfig.events.barat}
                sceneNumber="06"
                isActive={currentSceneIndex === 5}
                videoSrc={weddingConfig.media.videoScenes.scene06Barat}
              />
            </div>

            {/* Scene 07: Interactive Dhol Experience */}
            <div
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                currentSceneIndex === 6
                  ? 'opacity-100 scale-100 pointer-events-auto z-20'
                  : 'opacity-0 scale-95 pointer-events-none z-10'
              }`}
            >
              <DholInteractive
                isActive={currentSceneIndex === 6}
                videoSrc={weddingConfig.media.videoScenes.scene07Dhol}
              />
            </div>

            {/* Scene 08: Live Wedding Countdown */}
            <div
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                currentSceneIndex === 7
                  ? 'opacity-100 scale-100 pointer-events-auto z-20'
                  : 'opacity-0 scale-95 pointer-events-none z-10'
              }`}
            >
              <TruckNumberPlate
                isActive={currentSceneIndex === 7}
                targetDate={weddingConfig.weddingDay.countdownTarget}
                videoSrc={weddingConfig.media.videoScenes.scene08Countdown}
              />
            </div>

            {/* Scene 09: The Grand Finale */}
            <div
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                currentSceneIndex === 8
                  ? 'opacity-100 scale-100 pointer-events-auto z-20'
                  : 'opacity-0 scale-95 pointer-events-none z-10'
              }`}
            >
              <GrandFinaleScene
                isActive={currentSceneIndex === 8}
                onReplay={() => scrollToScene(0)}
                videoSrc={weddingConfig.media.videoScenes.scene09Finale}
              />
            </div>
          </div>

          {/* RIGHT SIDE: SCENE PROGRESS INDICATOR DOTS */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-1.5 p-1 rounded-full bg-black/40 backdrop-blur-md border border-amber-400/30">
            {SCENE_NAMES.map((name, idx) => (
              <button
                key={idx}
                onClick={() => scrollToScene(idx)}
                type="button"
                title={`Jump to ${name}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  currentSceneIndex === idx
                    ? 'w-2.5 h-6 bg-gradient-to-b from-amber-400 to-yellow-200 shadow-[0_0_8px_rgba(255,215,0,0.8)]'
                    : 'w-2 h-2 bg-amber-200/40 hover:bg-amber-300'
                }`}
              />
            ))}
          </div>

          {/* BOTTOM NAVIGATION ARROWS (HELPFUL ON DESKTOP & ACCESSIBLE BROWSING) */}
          <div className="absolute bottom-2 left-4 z-40 flex items-center gap-1">
            {currentSceneIndex > 0 && (
              <button
                onClick={handlePrevScene}
                type="button"
                className="p-1 rounded-full bg-black/50 border border-amber-400/40 text-amber-300 hover:bg-amber-500/20 cursor-pointer"
                title="Previous Scene"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
            )}
            {currentSceneIndex < totalScenes - 1 && (
              <button
                onClick={handleNextScene}
                type="button"
                className="p-1 rounded-full bg-black/50 border border-amber-400/40 text-amber-300 hover:bg-amber-500/20 cursor-pointer"
                title="Next Scene"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            )}
            <span className="text-[10px] font-plate text-amber-300/80 ml-1">
              {currentSceneIndex + 1}/{totalScenes}
            </span>
          </div>
        </div>
      </div>

      {/* TALL SCROLL TRACK: Enables Natural Mousewheel and Touch Scrolling to scrub 9 scenes */}
      <div
        ref={containerRef}
        style={{ height: `${totalScenes * 100}vh` }}
        className="w-full pointer-events-none"
      />
    </div>
  );
};
