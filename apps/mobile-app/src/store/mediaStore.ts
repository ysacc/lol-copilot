import { create } from 'zustand';
import type { MusicTrack } from '../types';

interface MediaState {
    currentTrack: MusicTrack | null;
    isPlaying: boolean;
    volume: number;

    setTrack: (track: MusicTrack) => void;
    togglePlay: () => void;
    stop: () => void;
    setVolume: (v: number) => void;
}

export const useMediaStore = create<MediaState>((set) => ({
    currentTrack: null,
    isPlaying: false,
    volume: 0.5,

    setTrack: (track) => set({ currentTrack: track, isPlaying: true }),
    togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
    stop: () => set({ currentTrack: null, isPlaying: false }),
    setVolume: (v) => set({ volume: v }),
}));
