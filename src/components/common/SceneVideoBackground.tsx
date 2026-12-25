import React, { useEffect, useRef } from 'react';

interface SceneVideoBackgroundProps {
  videoSrc: string;
  isActive: boolean;
  className?: string;
}

export const SceneVideoBackground: React.FC<SceneVideoBackgroundProps> = ({
  videoSrc,
  isActive,
  className = '',
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      // Play immediately when active
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Handled gracefully: user hasn't interacted or browser throttled
        });
      }
    } else {
      // Pause inactive background video to conserve mobile battery & memory
      video.pause();
    }
  }, [isActive]);

  return (
    <div className={`absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none ${className}`}>
      {/* 100% Full-Screen Cinematic Video Asset */}
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-cover transition-transform duration-1000 ease-out"
        style={{ transform: isActive ? 'scale(1.0)' : 'scale(1.03)' }}
      />

      {/* Very subtle protective gradient strictly at top and bottom edges (preserving 80%+ video center untouched) */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/70 via-black/25 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#051612]/95 via-black/50 to-transparent pointer-events-none" />
    </div>
  );
};
