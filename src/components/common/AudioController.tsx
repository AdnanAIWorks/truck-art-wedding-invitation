import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';

interface AudioControllerProps {
  autoPlayTrigger?: boolean;
}

export const AudioController: React.FC<AudioControllerProps> = ({ autoPlayTrigger = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(weddingConfig.media.soundtrackPath);
    audio.loop = true;
    audio.volume = 0.75;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  useEffect(() => {
    if (autoPlayTrigger && audioRef.current && !isPlaying) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Autoplay policy prevented immediate playback until user interaction
        });
    }
  }, [autoPlayTrigger, isPlaying]);

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (!isPlaying) {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsMuted(false);
          audioRef.current!.muted = false;
        })
        .catch(console.error);
    } else {
      const nextMuted = !isMuted;
      setIsMuted(nextMuted);
      audioRef.current.muted = nextMuted;
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
      <button
        onClick={toggleAudio}
        type="button"
        title={isPlaying && !isMuted ? 'Mute Music' : 'Play Music'}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full border shadow-lg backdrop-blur-md transition-all duration-300 cursor-pointer ${
          isPlaying && !isMuted
            ? 'bg-amber-500/30 border-amber-400 text-amber-300 shadow-[0_0_15px_rgba(244,180,26,0.4)]'
            : 'bg-black/60 border-zinc-700 text-zinc-300 hover:border-amber-400/50'
        }`}
      >
        <Music className={`w-3.5 h-3.5 ${isPlaying && !isMuted ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
        {isPlaying && !isMuted ? (
          <Volume2 className="w-4 h-4 text-amber-300" />
        ) : (
          <VolumeX className="w-4 h-4 text-zinc-400" />
        )}
        <span className="text-[11px] font-semibold tracking-wider uppercase font-plate">
          {isPlaying && !isMuted ? 'Music ON' : 'Music OFF'}
        </span>
      </button>
    </div>
  );
};
