import React, { useState } from "react";
import { API_BASE } from "@/lib/api";

// Only one clip plays at a time: starting a new one stops the one before it
let current: HTMLAudioElement | null = null;

// A speaker button that plays the backend's audio for a romaji reading, e.g. "shi" -> static/audio/romanji/shi.wav
const CharacterAudio: React.FC<{ reading: string }> = ({ reading }) => {
  const [playing, setPlaying] = useState(false);

  const play = () => {
    current?.pause();
    const audio = new Audio(`${API_BASE}/static/audio/romanji/${encodeURIComponent(reading)}.wav`);
    audio.onplay = () => setPlaying(true);
    audio.onpause = audio.onended = audio.onerror = () => setPlaying(false);
    current = audio;
    audio.play().catch(() => setPlaying(false));
  };

  return (
    <button
      type="button"
      className={`btn ${playing ? "btn-secondary" : "btn-outline-secondary"} d-inline-flex align-items-center justify-content-center p-0`}
      style={{ minWidth: 44, minHeight: 44 }}
      aria-label={`Play ${reading}`}
      onClick={play}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M11.536 14.01A8.47 8.47 0 0 0 14.026 8a8.47 8.47 0 0 0-2.49-6.01l-.708.707A7.48 7.48 0 0 1 13.025 8c0 2.071-.84 3.946-2.197 5.303z" />
        <path d="M10.121 12.596A6.48 6.48 0 0 0 12.025 8a6.48 6.48 0 0 0-1.904-4.596l-.707.707A5.48 5.48 0 0 1 11.025 8a5.48 5.48 0 0 1-1.61 3.89z" />
        <path d="M8.707 11.182A4.5 4.5 0 0 0 10.025 8a4.5 4.5 0 0 0-1.318-3.182L8 5.525A3.5 3.5 0 0 1 9.025 8 3.5 3.5 0 0 1 8 10.475zM6.717 3.55A.5.5 0 0 1 7 4v8a.5.5 0 0 1-.812.39L3.825 10.5H1.5A.5.5 0 0 1 1 10V6a.5.5 0 0 1 .5-.5h2.325l2.363-1.89a.5.5 0 0 1 .529-.06" />
      </svg>
    </button>
  );
};

export default CharacterAudio;
