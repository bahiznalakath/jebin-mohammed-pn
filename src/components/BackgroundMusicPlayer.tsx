import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';

const SESSION_PREF_KEY = 'wedding_music_pref';
const SESSION_MUTED_KEY = 'wedding_music_muted';
const TARGET_VOLUME = 0.42;

interface BackgroundMusicPlayerProps {
  /** Incremented/triggered when user clicks OPEN INVITATION */
  playTrigger: number;
}

export const BackgroundMusicPlayer: React.FC<BackgroundMusicPlayerProps> = ({
  playTrigger,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_MUTED_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [hasError, setHasError] = useState(false);

  const clearFade = useCallback(() => {
    if (fadeIntervalRef.current !== null) {
      window.clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  }, []);

  const fadeInAudio = useCallback(
    (audio: HTMLAudioElement) => {
      clearFade();
      audio.volume = 0;
      let step = 0;
      const steps = 18;
      fadeIntervalRef.current = window.setInterval(() => {
        step += 1;
        const nextVol = Math.min(TARGET_VOLUME, (step / steps) * TARGET_VOLUME);
        audio.volume = nextVol;
        if (step >= steps) {
          clearFade();
        }
      }, 80);
    },
    [clearFade]
  );

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || hasError) return;

    try {
      audio.muted = isMuted;
      await audio.play();
      fadeInAudio(audio);
      setIsPlaying(true);
      try {
        sessionStorage.setItem(SESSION_PREF_KEY, 'playing');
      } catch {
        // Ignore storage errors in private browsing
      }
    } catch {
      // Browser blocked autoplay or audio not ready yet; user can tap Play manually
      setIsPlaying(false);
    }
  }, [fadeInAudio, hasError, isMuted]);

  const pausePlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    clearFade();
    audio.pause();
    setIsPlaying(false);
    try {
      sessionStorage.setItem(SESSION_PREF_KEY, 'paused');
    } catch {
      // Ignore storage errors
    }
  }, [clearFade]);

  useEffect(() => {
    if (playTrigger > 0) {
      let pref: string | null = null;
      try {
        pref = sessionStorage.getItem(SESSION_PREF_KEY);
      } catch {
        pref = null;
      }
      if (pref !== 'paused') {
        void startPlayback();
      }
    }
  }, [playTrigger, startPlayback]);

  useEffect(() => {
    return () => {
      clearFade();
    };
  }, [clearFade]);

  const togglePlayPause = () => {
    if (hasError) return;
    if (isPlaying) {
      pausePlayback();
    } else {
      void startPlayback();
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
    try {
      sessionStorage.setItem(SESSION_MUTED_KEY, String(nextMuted));
    } catch {
      // Ignore storage errors
    }
  };

  if (hasError) {
    return null;
  }

  return (
    <div
      className="music-player"
      role="region"
      aria-label="Background Music Controls"
    >
      <audio
        ref={audioRef}
        src={WEDDING_CONFIG.media.audioSrc}
        loop
        preload="none"
        onError={() => setHasError(true)}
      />

      <button
        type="button"
        onClick={togglePlayPause}
        className="music-player__btn"
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        title={isPlaying ? 'Pause Music' : 'Play Music'}
      >
        {isPlaying ? (
          <Pause size={15} strokeWidth={2} aria-hidden="true" />
        ) : (
          <Play size={15} strokeWidth={2} aria-hidden="true" />
        )}
      </button>

      <div className="music-player__status" aria-hidden="true">
        {isPlaying && !isMuted ? (
          <svg className="music-eq" width="16" height="14" viewBox="0 0 16 14">
            <rect className="eq-bar" x="1" y="3" width="2.5" height="11" rx="1" fill="currentColor" />
            <rect className="eq-bar" x="6.5" y="1" width="2.5" height="13" rx="1" fill="currentColor" />
            <rect className="eq-bar" x="12" y="4" width="2.5" height="10" rx="1" fill="currentColor" />
          </svg>
        ) : (
          <span className="music-player__label">
            {isPlaying ? 'Muted' : 'Music'}
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={toggleMute}
        className="music-player__btn"
        aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
        title={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? (
          <VolumeX size={15} strokeWidth={2} aria-hidden="true" />
        ) : (
          <Volume2 size={15} strokeWidth={2} aria-hidden="true" />
        )}
      </button>
    </div>
  );
};
