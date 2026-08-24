"use client";

import { useEffect, useRef, useState } from "react";
import { YOUTUBE_PLAYLIST_ID } from "@/lib/playlist";

interface YouTubePlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (volume: number) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getVideoData: () => {
    title: string;
  };
}

interface YouTubeAPI {
  Player: new (
    element: HTMLElement,
    options: {
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: () => void;
        onStateChange?: (event: { data: number }) => void;
      };
    },
  ) => YouTubePlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YouTubeAPI;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function useYouTubePlayer() {
  const playerRef = useRef<YouTubePlayer | null>(null);

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [title, setTitle] = useState("");
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const script = document.createElement("script");

    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;

    document.body.appendChild(script);

    window.onYouTubeIframeAPIReady = () => {
      const container = document.getElementById("youtube-player");

      if (!container || !window.YT) return;

      playerRef.current = new window.YT.Player(container, {
        playerVars: {
          listType: "playlist",
          list: YOUTUBE_PLAYLIST_ID,
          playsinline: 1,
          controls: 0,
          disablekb: 1,
          rel: 0,
        },

        events: {
          onReady: () => {
            setIsReady(true);
          },

          onStateChange: (event) => {
            if (!window.YT) return;

            const state = event.data;

            setIsPlaying(state === window.YT.PlayerState.PLAYING);

            if (
              state === window.YT.PlayerState.PLAYING ||
              state === window.YT.PlayerState.CUED
            ) {
              const data = playerRef.current?.getVideoData();

              if (data?.title) {
                setTitle(data.title);
              }
            }
          },
        },
      });
    };

    return () => {
      delete window.onYouTubeIframeAPIReady;
      script.remove();
    };
  }, []);

  useEffect(() => {
    if (!isReady) return;

    const interval = window.setInterval(() => {
      if (!playerRef.current) return;

      setCurrentTime(playerRef.current.getCurrentTime());
      setDuration(playerRef.current.getDuration());

      const data = playerRef.current.getVideoData();

      if (data?.title) {
        setTitle(data.title);
      }
    }, 500);

    return () => window.clearInterval(interval);
  }, [isReady]);

  const play = () => {
    playerRef.current?.playVideo();
  };

  const pause = () => {
    playerRef.current?.pauseVideo();
  };

  const setVolume = (volume: number) => {
    playerRef.current?.setVolume(volume);
  };

  return {
    isReady,
    isPlaying,
    title,
    currentTime,
    duration,
    play,
    pause,
    setVolume,
  };
}
