"use client";

import PlayerControls from "./PlayerControls";
import { useYouTubePlayer } from "@/hooks/useYouTubePlayer";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) {
    return "00:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes.toString().padStart(2, "0")}:${remainingSeconds
    .toString()
    .padStart(2, "0")}`;
}

export default function RadioPlayer() {
  const {
    isReady,
    isPlaying,
    title,
    currentTime,
    duration,
    play,
    pause,
    setVolume,
  } = useYouTubePlayer();

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <>
      <div
        id="youtube-player"
        className="pointer-events-none fixed h-px w-px opacity-0"
        aria-hidden="true"
      />

      <section className="fixed bottom-6 left-1/2 z-30 w-[calc(100%-2rem)] max-w-md -translate-x-1/2">
        <div className="rounded-2xl border border-white/15 bg-black/25 p-4 text-white shadow-2xl backdrop-blur-xl">
          <div className="mb-4">
            <p className="mb-1 text-[9px] uppercase tracking-[0.3em] text-white/50">
              {isPlaying ? "Now Playing" : "Yamamichi Kissa Radio"}
            </p>

            <h2 className="truncate text-sm font-medium">
              {title || "Waiting for radio..."}
            </h2>
          </div>

          <div className="mb-4">
            <div className="h-px w-full overflow-hidden bg-white/15">
              <div
                className="h-full bg-white transition-[width] duration-500"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>

            <div className="mt-2 flex justify-between text-[9px] tabular-nums text-white/40">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[9px] uppercase tracking-[0.2em] text-white/40">
              {isReady ? "Live from YouTube" : "Connecting..."}
            </span>

            <PlayerControls
              isPlaying={isPlaying}
              onPlay={play}
              onPause={pause}
              onVolumeChange={setVolume}
            />
          </div>
        </div>
      </section>
    </>
  );
}
