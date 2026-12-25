import React, { useEffect, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Music, Disc3 } from 'lucide-react';
import { audioManager, AVAILABLE_TRACKS, type AudioState } from '../../utils/audioManager';

export const AudioPlayerWidget: React.FC = () => {
  const [audioState, setAudioState] = useState<AudioState>(audioManager.getState());
  const [showControls, setShowControls] = useState(false);

  useEffect(() => {
    const unsubscribe = audioManager.subscribe((state) => {
      setAudioState(state);
    });
    return unsubscribe;
  }, []);

  const handleTogglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    audioManager.togglePlay();
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    audioManager.toggleMute();
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const val = parseFloat(e.target.value);
    audioManager.setVolume(val);
  };

  const handleSwitchTrack = (e: React.MouseEvent, trackId: string) => {
    e.stopPropagation();
    const target = AVAILABLE_TRACKS.find((t) => t.id === trackId);
    if (target) {
      audioManager.switchTrack(target);
    }
  };

  return (
    <div className="fixed top-3 right-3 z-50 flex flex-col items-end gap-1.5 select-none">
      {/* Expanded Track & Volume Settings Popover */}
      {showControls && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col gap-2 p-3 rounded-2xl bg-black/90 backdrop-blur-lg border border-amber-400/60 shadow-2xl text-xs max-w-xs animate-fadeIn"
        >
          {/* Track Selector */}
          <div className="text-[10px] text-amber-300/80 font-bold uppercase tracking-wider mb-0.5">
            Select Music Track:
          </div>
          <div className="flex flex-col gap-1.5">
            {AVAILABLE_TRACKS.map((t) => (
              <button
                key={t.id}
                onClick={(e) => handleSwitchTrack(e, t.id)}
                type="button"
                className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition-all cursor-pointer ${
                  audioState.currentTrackId === t.id
                    ? 'bg-amber-400/25 border border-amber-400 text-amber-300 font-bold shadow-sm'
                    : 'bg-white/5 border border-transparent text-zinc-300 hover:bg-white/10'
                }`}
              >
                <span className="truncate pr-2">{t.tag}</span>
                {audioState.currentTrackId === t.id && (
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                )}
              </button>
            ))}
          </div>

          {/* Volume Slider */}
          <div className="pt-2 border-t border-amber-400/20 flex items-center justify-between gap-2 mt-1">
            <span className="text-[10px] text-amber-300 font-bold">VOL</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={audioState.volume}
              onChange={handleVolumeChange}
              className="w-24 h-1.5 accent-amber-400 bg-zinc-700 rounded-lg cursor-pointer"
            />
            <span className="text-[10px] text-amber-200 w-7 text-right font-mono">
              {Math.round(audioState.volume * 100)}%
            </span>
          </div>
        </div>
      )}

      {/* Main Music Control Capsule */}
      <div className="flex items-center gap-1.5 p-1.5 pl-3 rounded-full bg-[#082018]/90 backdrop-blur-lg border-2 border-amber-400/80 shadow-[0_4px_25px_rgba(0,0,0,0.8)]">
        
        {/* Animated Soundwave Equalizer Bars */}
        <div
          onClick={handleTogglePlay}
          className="flex items-end gap-0.5 h-4 cursor-pointer pr-1"
          title={audioState.isPlaying ? 'Music is Playing (Click to Pause)' : 'Music Paused (Click to Play)'}
        >
          <div
            className={`w-1 rounded-full bg-amber-400 transition-all duration-300 ${
              audioState.isPlaying && !audioState.isMuted
                ? 'h-3.5 animate-pulse'
                : 'h-1.5 opacity-50'
            }`}
          />
          <div
            className={`w-1 rounded-full bg-yellow-300 transition-all duration-300 ${
              audioState.isPlaying && !audioState.isMuted
                ? 'h-4 animate-bounce'
                : 'h-1 opacity-50'
            }`}
            style={{ animationDelay: '0.15s' }}
          />
          <div
            className={`w-1 rounded-full bg-rose-400 transition-all duration-300 ${
              audioState.isPlaying && !audioState.isMuted
                ? 'h-2.5 animate-pulse'
                : 'h-1.5 opacity-50'
            }`}
            style={{ animationDelay: '0.3s' }}
          />
          <div
            className={`w-1 rounded-full bg-teal-400 transition-all duration-300 ${
              audioState.isPlaying && !audioState.isMuted
                ? 'h-3 animate-bounce'
                : 'h-1 opacity-50'
            }`}
            style={{ animationDelay: '0.2s' }}
          />
        </div>

        {/* Current Track Tag Pill */}
        <span
          onClick={() => setShowControls(!showControls)}
          className="text-[10px] font-bold text-amber-300 font-plate uppercase tracking-wider cursor-pointer hover:underline pr-1 hidden xs:inline"
        >
          {audioState.currentTrackId === 'trending-dhol' ? '🔥 Dhol Beat' : '🎺 Shehnai'}
        </span>

        {/* Play / Pause Toggle Button */}
        <button
          onClick={handleTogglePlay}
          type="button"
          title={audioState.isPlaying ? 'Pause Music' : 'Play Music'}
          className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${
            audioState.isPlaying
              ? 'bg-amber-400 text-stone-950 hover:bg-yellow-300 shadow-[0_0_10px_rgba(244,180,26,0.6)]'
              : 'bg-zinc-800 text-amber-300 hover:bg-zinc-700'
          }`}
        >
          {audioState.isPlaying ? (
            <Pause className="w-3.5 h-3.5 fill-current" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
          )}
        </button>

        {/* Mute / Unmute Button */}
        <button
          onClick={handleToggleMute}
          type="button"
          title={audioState.isMuted ? 'Unmute Sound' : 'Mute Sound'}
          className="w-7 h-7 rounded-full flex items-center justify-center bg-black/40 text-amber-300 hover:bg-amber-500/20 cursor-pointer transition-colors"
        >
          {audioState.isMuted ? (
            <VolumeX className="w-3.5 h-3.5 text-rose-400" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-amber-300" />
          )}
        </button>

        {/* Options / Settings Toggle Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowControls(!showControls);
          }}
          type="button"
          title="Track & Volume Options"
          className="w-6 h-6 rounded-full flex items-center justify-center text-amber-300/80 hover:text-amber-200 cursor-pointer"
        >
          <Disc3 className={`w-3.5 h-3.5 ${audioState.isPlaying && !audioState.isMuted ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
        </button>
      </div>

      {/* Floating Prompt if Browser Autoplay Blocked Audio */}
      {!audioState.isPlaying && audioState.errorMessage && (
        <button
          onClick={handleTogglePlay}
          className="px-3 py-1 rounded-full bg-rose-600/95 text-white text-xs font-semibold shadow-lg animate-bounce flex items-center gap-1.5 cursor-pointer mt-1"
        >
          <Music className="w-3.5 h-3.5" />
          Tap to Play Music
        </button>
      )}
    </div>
  );
};
