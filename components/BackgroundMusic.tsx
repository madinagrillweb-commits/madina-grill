'use client';

import { useState, useRef, useEffect } from 'react';

const MUSIC_SRC = '/bg-music.mp3';

export default function BackgroundMusic() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    audioRef.current = new Audio(MUSIC_SRC);
    const audio = audioRef.current;
    audio.loop = true;
    audio.volume = 0.4;

    const tryPlay = () => {
      if (!audioRef.current) return;
      audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
    };

    const onCanPlay = () => {
      tryPlay();
    };

    audio.addEventListener('canplaythrough', onCanPlay);
    tryPlay();

    const onFirstInteraction = () => {
      tryPlay();
      document.removeEventListener('click', onFirstInteraction);
      document.removeEventListener('touchstart', onFirstInteraction);
      document.removeEventListener('keydown', onFirstInteraction);
    };
    document.addEventListener('click', onFirstInteraction, { once: true });
    document.addEventListener('touchstart', onFirstInteraction, { once: true, passive: true });
    document.addEventListener('keydown', onFirstInteraction, { once: true });

    return () => {
      audio.pause();
      audio.removeEventListener('canplaythrough', onCanPlay);
      document.removeEventListener('click', onFirstInteraction);
      document.removeEventListener('touchstart', onFirstInteraction);
      document.removeEventListener('keydown', onFirstInteraction);
      audioRef.current = null;
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().catch(() => setPlaying(false));
      setPlaying(true);
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="bg-music-btn"
      aria-label={playing ? 'Pause nasheed' : 'Play nasheed'}
      title={playing ? 'Pause nasheed' : 'Play nasheed'}
    >
      {playing ? (
        <span className="bg-music-icon" aria-hidden>🔊</span>
      ) : (
        <span className="bg-music-icon bg-music-icon-muted" aria-hidden>🔇</span>
      )}
      <span className="bg-music-label">{playing ? 'Nasheed on' : 'Play me'}</span>
    </button>
  );
}
