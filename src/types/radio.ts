export type PlayerState =
  | "unstarted"
  | "ended"
  | "playing"
  | "paused"
  | "buffering"
  | "cued";

export interface RadioState {
  isReady: boolean;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  title: string;
}
