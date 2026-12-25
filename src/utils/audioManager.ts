/**
 * =======================================================================
 * PAKISTANI TRUCK ART — PERSISTENT AUDIO MANAGER (SINGLETON)
 * =======================================================================
 * Manages persistent background wedding soundtrack with zero-latency
 * Web Audio API fallback, volume fading, play/pause, and mute control.
 */

import { weddingConfig } from '../config/weddingConfig';

type AudioListener = (state: AudioState) => void;

export interface TrackOption {
  id: string;
  name: string;
  path: string;
  tag: string;
}

export const AVAILABLE_TRACKS: TrackOption[] = [
  {
    id: 'trending-dhol',
    name: 'Trending Punjabi Dhol Beats',
    path: '/audio/trending_dhol_beat.mp3',
    tag: '🔥 Trending Dhol',
  },
  {
    id: 'royal-symphony',
    name: 'Shehnai & Dhol Symphony',
    path: '/audio/punjabi_wedding_instrumental.wav',
    tag: '🎺 Royal Shehnai',
  },
];

export interface AudioState {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  currentTrackId: string;
  currentTrackName: string;
  hasUserInteracted: boolean;
  errorMessage: string | null;
}

class AudioManager {
  private static instance: AudioManager;
  private audioElement: HTMLAudioElement | null = null;
  private audioContext: AudioContext | null = null;
  private listeners: Set<AudioListener> = new Set();

  private state: AudioState = {
    isPlaying: false,
    isMuted: false,
    volume: 0.85,
    currentTrackId: 'trending-dhol',
    currentTrackName: weddingConfig.media.soundtrackName,
    hasUserInteracted: false,
    errorMessage: null,
  };

  private constructor() {
    this.initAudioElement();
  }

  public static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  private initAudioElement() {
    if (typeof window === 'undefined') return;

    try {
      const audio = new Audio();
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = this.state.volume;
      audio.muted = this.state.isMuted;
      audio.src = weddingConfig.media.soundtrackPath;

      audio.addEventListener('playing', () => {
        this.state.isPlaying = true;
        this.state.errorMessage = null;
        this.notifyListeners();
      });

      audio.addEventListener('pause', () => {
        this.state.isPlaying = false;
        this.notifyListeners();
      });

      audio.addEventListener('error', (e) => {
        console.warn('Audio element error:', e);
        // Fallback to wav if mp3 failed
        if (audio.src.endsWith('.mp3')) {
          audio.src = '/audio/punjabi_wedding_instrumental.wav';
          audio.load();
        } else {
          this.state.errorMessage = 'Audio playback could not load';
          this.notifyListeners();
        }
      });

      this.audioElement = audio;
    } catch (err) {
      this.state.errorMessage = err instanceof Error ? err.message : 'Audio initialization error';
    }
  }

  public getState(): AudioState {
    return { ...this.state };
  }

  public subscribe(listener: AudioListener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners() {
    const currentState = this.getState();
    this.listeners.forEach((listener) => listener(currentState));
  }

  /**
   * Initializes audio context and starts music playback upon user interaction
   */
  public async play(): Promise<boolean> {
    this.state.hasUserInteracted = true;

    if (!this.audioElement) {
      this.initAudioElement();
    }

    if (this.audioElement) {
      try {
        this.audioElement.muted = this.state.isMuted;
        this.audioElement.volume = this.state.volume;
        await this.audioElement.play();
        this.state.isPlaying = true;
        this.state.errorMessage = null;
        this.notifyListeners();
        return true;
      } catch (err) {
        console.warn('Audio playback failed or was blocked by browser:', err);
        this.state.isPlaying = false;
        this.state.errorMessage = 'Tap to play music';
        this.notifyListeners();
        return false;
      }
    }
    return false;
  }

  public pause() {
    if (this.audioElement) {
      this.audioElement.pause();
      this.state.isPlaying = false;
      this.notifyListeners();
    }
  }

  public togglePlay() {
    if (this.state.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  public toggleMute() {
    this.setMuted(!this.state.isMuted);
  }

  public setMuted(muted: boolean) {
    this.state.isMuted = muted;
    if (this.audioElement) {
      this.audioElement.muted = muted;
    }
    this.notifyListeners();
  }

  public setVolume(vol: number) {
    const clamped = Math.max(0, Math.min(1, vol));
    this.state.volume = clamped;
    if (this.audioElement) {
      this.audioElement.volume = clamped;
    }
    this.notifyListeners();
  }

  public switchTrack(track: TrackOption) {
    if (!this.audioElement) {
      this.initAudioElement();
    }
    if (this.audioElement) {
      const wasPlaying = this.state.isPlaying;
      this.state.currentTrackId = track.id;
      this.state.currentTrackName = track.name;
      this.audioElement.src = track.path;
      this.audioElement.load();
      if (wasPlaying || this.state.hasUserInteracted) {
        this.audioElement.play().catch(console.warn);
      }
      this.notifyListeners();
    }
  }

  /**
   * Instant zero-latency Dhol hit sound effect
   */
  public playDholHit(strength = 1) {
    try {
      if (!this.audioContext) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        this.audioContext = new AudioCtx();
      }

      if (this.audioContext.state === 'suspended') {
        this.audioContext.resume();
      }

      const ctx = this.audioContext;
      const now = ctx.currentTime;

      // Low Dagga Thump
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(115 * strength, now);
      osc.frequency.exponentialRampToValueAtTime(36, now + 0.38);

      gain.gain.setValueAtTime(0.9 * strength * this.state.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.46);

      // High Tihli Snap
      const snapOsc = ctx.createOscillator();
      const snapGain = ctx.createGain();
      snapOsc.type = 'triangle';
      snapOsc.frequency.setValueAtTime(390, now);
      snapOsc.frequency.exponentialRampToValueAtTime(110, now + 0.12);

      snapGain.gain.setValueAtTime(0.45 * strength * this.state.volume, now);
      snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

      snapOsc.connect(snapGain);
      snapGain.connect(ctx.destination);
      snapOsc.start(now);
      snapOsc.stop(now + 0.16);
    } catch {
      // AudioContext unavailable
    }
  }
}

export const audioManager = AudioManager.getInstance();
