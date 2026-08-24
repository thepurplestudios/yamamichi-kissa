"use client";

import { Pause, Play, Volume2 } from "lucide-react";

interface PlayerControlsProps {
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onVolumeChange: (volume: number) => void;
}

export default function PlayerControls({
  isPlaying,
  onPlay,
  onPause,
  onVolumeChange,
}: PlayerControlsProps) {
  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        onClick={isPlaying ? onPause : onPlay}
        aria-label={isPlaying ? "Pause" : "Play"}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20"
      >
        {isPlaying ? (
          <Pause size={18} strokeWidth={1.5} />
        ) : (
          <Play size={18} strokeWidth={1.5} />
        )}
      </button>

      <div className="flex items-center gap-2">
        <Volume2 size={15} strokeWidth={1.5} className="text-white/60" />

        <input
          type="range"
          min="0"
          max="100"
          defaultValue="70"
          onChange={(event) => onVolumeChange(Number(event.target.value))}
          aria-label="Volume"
          className="w-20 accent-white"
        />
      </div>
    </div>
  );
}
