"use client";

import React, {
    createContext, useContext, useRef, useState,
    useCallback, useEffect,
} from "react";
import YouTube from "react-youtube";

// ── Types ──────────────────────────────────────────────────────────
export const EMOTIONS = ["Happy", "Sad", "Angry", "Surprise", "Fear", "Neutral"] as const;
export type Emotion = typeof EMOTIONS[number];

export const EMOTION_SEEDS: Record<Emotion, { videoId: string; color: string; label: string; emoji: string; query: string }> = {
    Happy: { query: "happy upbeat", videoId: "ZbZSe6N_BXs", color: "#f59e0b", label: "HAPPY", emoji: "😄" },
    Sad: { query: "sad emotional", videoId: "hLQl3WQQoQ0", color: "#60a5fa", label: "SAD", emoji: "😢" },
    Angry: { query: "intense power", videoId: "2vy6VSm8DpY", color: "#ef4444", label: "ANGRY", emoji: "😤" },
    Surprise: { query: "exciting pop", videoId: "RgKAFK5djSk", color: "#a78bfa", label: "SURPRISED", emoji: "😮" },
    Fear: { query: "calm soothing", videoId: "jfKfPfyJRdk", color: "#34d399", label: "ANXIOUS", emoji: "😨" },
    Neutral: { query: "chill lofi", videoId: "MV_3Dpw-BRY", color: "#00f0ff", label: "NEUTRAL", emoji: "😐" },
};

// Telugu-first queues per emotion
export const SONG_QUEUES: Record<Emotion, string[]> = {
    Happy: ["YR1BHUMqCpU", "9XTP9xNHNAY", "0hKczHZVJEI", "SBQE8tB4i0k", "XC-AnRZyFRY", "ZbZSe6N_BXs", "VuNIsY6JdUw", "7LDNyHRaBt0", "kffacxfA7G4", "RgKAFK5djSk", "60ItHLz5WEA", "nfWlot6h_JM"],
    Sad: ["hLQl3WQQoQ0", "kXYiU_JCYtU", "vx2u5uUu3DE", "Pj4TpJNjtnc", "8Z8_9r0P8b8", "JwYX52BP2Sk", "oBmnNPWvEKQ", "3ZIUUNxqpAY", "4Tr0otuiQuU", "kXYiU_JCYtU", "hLQl3WQQoQ0", "DWcJFNfaw9c"],
    Angry: ["2vy6VSm8DpY", "uelHwf8o7_U", "r9HsVxvV4Hc", "DKHdGx-0E5c", "9bZkp7q19f0", "YqeW9_5kURI", "5IsSpAOD6K8", "vEFBJupjKek", "ktvTqknDobU", "CDl9ZMfj6aU", "uelHwf8o7_U", "2vy6VSm8DpY"],
    Surprise: ["SBQE8tB4i0k", "XC-AnRZyFRY", "YR1BHUMqCpU", "0hKczHZVJEI", "9XTP9xNHNAY", "RgKAFK5djSk", "kffacxfA7G4", "VuNIsY6JdUw", "60ItHLz5WEA", "nfWlot6h_JM", "ZbZSe6N_BXs", "9XTP9xNHNAY"],
    Fear: ["kXYiU_JCYtU", "Pj4TpJNjtnc", "vx2u5uUu3DE", "5qap5aO4i9A", "lTRiuFIWV54", "JwYX52BP2Sk", "oBmnNPWvEKQ", "3ZIUUNxqpAY", "jfKfPfyJRdk", "DWcJFNfaw9c", "MV_3Dpw-BRY", "kXYiU_JCYtU"],
    Neutral: ["lTRiuFIWV54", "kXYiU_JCYtU", "vx2u5uUu3DE", "DKHdGx-0E5c", "r9HsVxvV4Hc", "oBmnNPWvEKQ", "3ZIUUNxqpAY", "VuNIsY6JdUw", "5qap5aO4i9A", "jfKfPfyJRdk", "MV_3Dpw-BRY", "DWcJFNfaw9c"],
};

// ── Context shape ──────────────────────────────────────────────────
interface PlayerCtx {
    // state
    detectedEmotion: Emotion;
    currentSongId: string;
    songIndex: number;
    isPlaying: boolean;
    currentTime: number;
    duration: number;
    repeatMode: boolean;
    seed: typeof EMOTION_SEEDS[Emotion];
    currentQueue: string[];
    // actions
    applyEmotion: (emotion: Emotion, songId?: string) => void;
    togglePlay: () => void;
    handleNext: () => void;
    handlePrev: () => void;
    handleShuffle: () => void;
    handleRepeat: () => void;
    handleSeek: (ratio: number) => void;
    formatTime: (s: number) => string;
}

const PlayerContext = createContext<PlayerCtx | null>(null);

export function usePlayer() {
    const ctx = useContext(PlayerContext);
    if (!ctx) throw new Error("usePlayer must be used inside PlayerProvider");
    return ctx;
}

// ── Provider ───────────────────────────────────────────────────────
export function PlayerProvider({ children }: { children: React.ReactNode }) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const playerRef = useRef<any>(null);
    const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const [playerState, setPlayerState] = useState(0);
    const [detectedEmotion, setDetectedEmotion] = useState<Emotion>("Neutral");
    const [currentSongId, setCurrentSongId] = useState("MV_3Dpw-BRY");
    const [songIndex, setSongIndex] = useState(0);
    const [repeatMode, setRepeatMode] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);

    const isPlaying = playerState === 1;
    const seed = EMOTION_SEEDS[detectedEmotion] ?? EMOTION_SEEDS["Neutral"];
    const currentQueue = SONG_QUEUES[detectedEmotion] ?? SONG_QUEUES["Neutral"];

    // ── helpers ───────────────────────────────────────────────────
    const formatTime = (secs: number) => {
        if (!secs || isNaN(secs)) return "0:00";
        const m = Math.floor(secs / 60);
        const s = String(Math.floor(secs % 60)).padStart(2, "0");
        return `${m}:${s}`;
    };

    // ── actions ───────────────────────────────────────────────────
    const applyEmotion = useCallback((emotion: Emotion, songId?: string) => {
        const safe: Emotion = EMOTION_SEEDS[emotion] ? emotion : "Neutral";
        setDetectedEmotion(safe);
        setSongIndex(0);
        setCurrentTime(0); setDuration(0);
        setCurrentSongId(songId || SONG_QUEUES[safe][0] || EMOTION_SEEDS[safe].videoId);
        setTimeout(() => playerRef.current?.playVideo(), 800);
    }, []);

    const handleNext = useCallback(() => {
        const queue = SONG_QUEUES[detectedEmotion] ?? SONG_QUEUES["Neutral"];
        const idx = (songIndex + 1) % queue.length;
        setSongIndex(idx);
        setCurrentSongId(queue[idx]);
        setCurrentTime(0); setDuration(0);
        setTimeout(() => playerRef.current?.playVideo(), 600);
    }, [detectedEmotion, songIndex]);

    const handlePrev = useCallback(() => {
        const queue = SONG_QUEUES[detectedEmotion] ?? SONG_QUEUES["Neutral"];
        const idx = (songIndex - 1 + queue.length) % queue.length;
        setSongIndex(idx);
        setCurrentSongId(queue[idx]);
        setCurrentTime(0); setDuration(0);
        setTimeout(() => playerRef.current?.playVideo(), 600);
    }, [detectedEmotion, songIndex]);

    const handleShuffle = useCallback(() => {
        const emotions = Object.keys(EMOTION_SEEDS) as Emotion[];
        const e = emotions[Math.floor(Math.random() * emotions.length)];
        const q = SONG_QUEUES[e];
        const i = Math.floor(Math.random() * q.length);
        setSongIndex(i);
        applyEmotion(e, q[i]);
    }, [applyEmotion]);

    const handleRepeat = useCallback(() => setRepeatMode(r => !r), []);

    const togglePlay = useCallback(() => {
        isPlaying ? playerRef.current?.pauseVideo() : playerRef.current?.playVideo();
    }, [isPlaying]);

    const handleSeek = useCallback((ratio: number) => {
        if (!playerRef.current || duration === 0) return;
        const t = ratio * duration;
        playerRef.current.seekTo(t, true);
        setCurrentTime(t);
    }, [duration]);

    // ── progress polling ──────────────────────────────────────────
    useEffect(() => {
        if (isPlaying) {
            progressRef.current = setInterval(() => {
                if (playerRef.current) {
                    const t = playerRef.current.getCurrentTime?.() ?? 0;
                    const d = playerRef.current.getDuration?.() ?? 0;
                    setCurrentTime(t);
                    setDuration(d);
                    if (d > 0 && t >= d - 1) handleNext();
                }
            }, 500);
        } else {
            if (progressRef.current) clearInterval(progressRef.current);
        }
        return () => { if (progressRef.current) clearInterval(progressRef.current); };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isPlaying]);

    // ── YouTube handlers ──────────────────────────────────────────
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onReady = (e: any) => { playerRef.current = e.target; e.target.playVideo(); };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onStateChange = (e: any) => setPlayerState(e.data);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onError = (e: any) => { if (e.data === 150 || e.data === 101) handleNext(); };

    const ctx: PlayerCtx = {
        detectedEmotion, currentSongId, songIndex, isPlaying,
        currentTime, duration, repeatMode, seed, currentQueue,
        applyEmotion, togglePlay, handleNext, handlePrev,
        handleShuffle, handleRepeat, handleSeek, formatTime,
    };

    return (
        <PlayerContext.Provider value={ctx}>
            {/* Hidden persistent YouTube player — lives in the context, never unmounts */}
            <div className="hidden" aria-hidden>
                <YouTube
                    videoId={currentSongId}
                    opts={{
                        height: "1", width: "1",
                        playerVars: {
                            autoplay: 1, controls: 0, fs: 0, rel: 0,
                            modestbranding: 1,
                            loop: repeatMode ? 1 : 0,
                            playlist: repeatMode ? currentSongId : undefined,
                        },
                    }}
                    onReady={onReady}
                    onStateChange={onStateChange}
                    onError={onError}
                />
            </div>
            {children}
        </PlayerContext.Provider>
    );
}
