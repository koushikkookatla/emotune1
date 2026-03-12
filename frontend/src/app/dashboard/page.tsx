"use client";

import {
    Play, Pause, Shuffle, Repeat, Moon, Zap, Target, Smile,
    Disc3, Camera, CameraOff, Loader2, ChevronDown, SkipBack, SkipForward,
} from "lucide-react";
import React, { useState, useRef, useCallback, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { usePlayer, EMOTIONS, EMOTION_SEEDS, type Emotion } from "@/context/PlayerContext";

const PLAYLIST = [
    { title: "CHILL GROOVES", desc: "Deep Obsidian Calm", date: "Felt: CALM // 22:30", icon: Moon, color: "#60a5fa", glowColor: "rgba(96,165,250,0.3)", borderColor: "rgba(96,165,250,0.4)", bgColor: "rgba(96,165,250,0.08)" },
    { title: "ENERGY BOOST", desc: "Electric Violet Energy", date: "Felt: ENERGETIC // 10:15", icon: Zap, color: "#b026ff", glowColor: "rgba(176,38,255,0.3)", borderColor: "rgba(176,38,255,0.4)", bgColor: "rgba(176,38,255,0.08)", active: true },
    { title: "FOCUS BEATS", desc: "Soft Amber Study", date: "Felt: FOCUSED // 16:45", icon: Target, color: "#fb923c", glowColor: "rgba(251,146,60,0.3)", borderColor: "rgba(251,146,60,0.4)", bgColor: "rgba(251,146,60,0.08)" },
    { title: "JOYFUL RHYTHMS", desc: "Neon Teal Joy", date: "Felt: HAPPY // 12:00", icon: Smile, color: "#00f0ff", glowColor: "rgba(0,240,255,0.3)", borderColor: "rgba(0,240,255,0.4)", bgColor: "rgba(0,240,255,0.08)" },
];

/* ── Vinyl Record ── */
const VinylRecord = ({ isPlaying, emotionColor }: { isPlaying: boolean; emotionColor: string }) => (
    <div className="relative w-[220px] h-[220px] shrink-0 select-none mx-auto">
        <div className="absolute inset-0 rounded-full blur-[50px] mix-blend-screen pointer-events-none" style={{ background: `${emotionColor}25`, transition: "background 1s" }} />
        <div className="w-full h-full rounded-full vinyl-disc border-4 border-[#121212] relative"
            style={{ animation: isPlaying ? "vinyl-spin 4s linear infinite" : "none" }}>
            {[16, 28, 42, 58, 74, 90, 106].map(r => (
                <div key={r} className="absolute inset-0 rounded-full" style={{ margin: `${r}px`, border: "1px solid rgba(255,255,255,0.04)" }} />
            ))}
            <div className="absolute top-1/2 left-1/2 w-24 h-24 -translate-x-1/2 -translate-y-1/2 rounded-full flex flex-col items-center justify-center"
                style={{ background: `radial-gradient(circle at 35% 35%, ${emotionColor}, #b026ff, #111)`, boxShadow: `inset 0 0 15px rgba(0,0,0,0.8), 0 0 20px ${emotionColor}40`, transition: "background 1s, box-shadow 1s" }}>
                <div className="absolute inset-0 bg-black/30 rounded-full" />
                <div className="z-10 flex flex-col items-center gap-1">
                    <div className="text-[6.5px] font-bold tracking-[0.2em] text-white/90 uppercase">NOW PLAYING</div>
                    <div className="w-4 h-4 rounded-full bg-black border-2 border-gray-400 shadow-[inset_0_0_4px_white]" />
                    <div className="text-[6px] font-bold text-white uppercase tracking-[0.3em]">EMOTUNE</div>
                </div>
            </div>
        </div>
    </div>
);

/* ── TrackItem ── */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TrackItem = ({ item, isActive }: { item: any; isActive?: boolean }) => {
    const Icon = item.icon || Play;
    return (
        <div className={`track-item p-4 ${isActive ? "active" : ""} relative z-10 w-full`}>
            <div className="w-14 h-14 rounded-full shrink-0 flex items-center justify-center border-2 transition-all relative overflow-hidden"
                style={{ borderColor: isActive ? item.borderColor : "rgba(255,255,255,0.1)", background: isActive ? item.bgColor : "rgba(0,0,0,0.4)", boxShadow: isActive ? `0 0 20px ${item.glowColor}` : "none" }}>
                {isActive && <div className="absolute inset-0 flex items-center justify-center opacity-20"><Disc3 className="w-12 h-12" style={{ color: item.color }} /></div>}
                <Icon className="w-5 h-5 relative z-10" style={{ color: item.color || "#00f0ff" }} />
            </div>
            <div className="flex-1 min-w-0">
                <h4 className="font-bold tracking-widest text-sm mb-0.5 truncate uppercase" style={{ color: isActive ? item.color : "rgba(255,255,255,0.9)" }}>{item.title}</h4>
                <p className="text-xs text-[rgba(255,255,255,0.45)] truncate mb-0.5">{item.desc}</p>
                <p className="text-[10px] text-[rgba(255,255,255,0.3)] tracking-widest uppercase font-mono">{item.date}</p>
            </div>
            {isActive && (
                <div className="absolute right-5 flex items-end gap-[3px] h-5">
                    {[40, 80, 60, 100].map((h, i) => (
                        <div key={i} className={`w-1 rounded-t-sm animate-[bounce_1s_infinite_${i * 0.3}s]`}
                            style={{ height: `${h}%`, background: item.color, boxShadow: `0 0 8px ${item.color}` }} />
                    ))}
                </div>
            )}
        </div>
    );
};

/* ── Emotion Dropdown ── */
function EmotionDropdown({ current, onChange }: { current: Emotion; onChange: (e: Emotion) => void }) {
    const [open, setOpen] = useState(false);
    const s = EMOTION_SEEDS[current];
    return (
        <div className="relative">
            <button onClick={() => setOpen(o => !o)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all hover:scale-105 text-sm font-bold tracking-widest"
                style={{ background: `${s.color}12`, border: `1px solid ${s.color}50`, color: s.color }}>
                <span>{s.emoji}</span><span>{s.label}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
            </button>
            {open && (
                <div className="absolute top-full mt-2 right-0 rounded-xl overflow-hidden z-50 w-44"
                    style={{ background: "rgba(10,12,20,0.96)", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 20px 60px rgba(0,0,0,0.8)" }}>
                    {EMOTIONS.map(em => {
                        const es = EMOTION_SEEDS[em];
                        return (
                            <button key={em} onClick={() => { onChange(em); setOpen(false); }}
                                className="w-full flex items-center gap-3 px-4 py-3 text-left text-sm font-bold tracking-widest transition-all hover:bg-white/5"
                                style={{ color: current === em ? es.color : "rgba(255,255,255,0.6)" }}>
                                <span>{es.emoji}</span><span>{es.label}</span>
                                {current === em && <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: es.color }} />}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

/* ── Auto Webcam Emotion Detector ── */
const SCAN_INTERVAL_MS = 90_000; // re-scan every 90 s
const COUNTDOWN = 5;

function AutoEmotionDetector({ onResult }: { onResult: (emotion: Emotion, songId: string) => void }) {
    const { user, token } = useAuth();
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const scanTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const cdRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const [phase, setPhase] = useState<"idle" | "countdown" | "scanning" | "done" | "error">("idle");
    const [countdown, setCountdown] = useState(COUNTDOWN);
    const [lastEmotion, setLastEmotion] = useState<Emotion | null>(null);
    const [camAllowed, setCamAllowed] = useState<boolean | null>(null); // null = unknown
    const [manualMode, setManualMode] = useState(false);

    const stopStream = useCallback(() => {
        streamRef.current?.getTracks().forEach(t => t.stop());
        streamRef.current = null;
    }, []);

    useEffect(() => () => {
        stopStream();
        if (cdRef.current) clearInterval(cdRef.current);
        if (scanTimerRef.current) clearInterval(scanTimerRef.current);
    }, [stopStream]);

    const doCapture = useCallback(async (stream: MediaStream) => {
        setPhase("scanning");
        // wait a moment for video to settle
        await new Promise(r => setTimeout(r, 700));
        const canvas = canvasRef.current;
        const video = videoRef.current;
        if (!canvas || !video || video.videoWidth === 0) {
            stopStream(); setPhase("error"); return;
        }
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        canvas.getContext("2d")?.drawImage(video, 0, 0);
        const b64 = canvas.toDataURL("image/jpeg", 0.7);
        stopStream();

        try {
            const res = await fetch("http://127.0.0.1:8000/api/recommend", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ user_id: user?.id || "guest", language_pref: "Telugu", image_base64: b64 }),
            });
            const data = await res.json();
            const emotion: Emotion = (data.emotion_processed as Emotion) || "Neutral";
            const songId = data.recommended_song_id || EMOTION_SEEDS[emotion].videoId;
            setLastEmotion(emotion);
            setPhase("done");
            onResult(emotion, songId);
            if (user?.id && token) {
                fetch("http://127.0.0.1:8000/api/log-history", {
                    method: "POST",
                    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                    body: JSON.stringify({ user_id: user.id, song_id: songId, detected_emotion: emotion, interaction: "auto-detect" }),
                }).catch(() => { });
            }
        } catch {
            setPhase("error");
            onResult("Neutral", EMOTION_SEEDS["Neutral"].videoId);
        }
    }, [onResult, stopStream, user, token]);

    const startScan = useCallback(async () => {
        if (!navigator.mediaDevices?.getUserMedia) { setCamAllowed(false); return; }
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 640 }, facingMode: "user" }, audio: false });
            streamRef.current = stream;
            if (videoRef.current) { videoRef.current.srcObject = stream; videoRef.current.play(); }
            setCamAllowed(true);
            setPhase("countdown");
            setCountdown(COUNTDOWN);
            cdRef.current = setInterval(() => {
                setCountdown(c => {
                    if (c <= 1) {
                        if (cdRef.current) clearInterval(cdRef.current);
                        doCapture(stream);
                        return 0;
                    }
                    return c - 1;
                });
            }, 1000);
        } catch {
            setCamAllowed(false);
            setPhase("error");
        }
    }, [doCapture]);

    // Auto-start on mount
    useEffect(() => { startScan(); }, [startScan]);

    // Periodic re-scan
    useEffect(() => {
        scanTimerRef.current = setInterval(() => startScan(), SCAN_INTERVAL_MS);
        return () => { if (scanTimerRef.current) clearInterval(scanTimerRef.current); };
    }, [startScan]);

    const seed = lastEmotion ? EMOTION_SEEDS[lastEmotion] : null;

    return (
        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
            <div className="flex items-start gap-4">
                {/* Camera preview */}
                <div className="relative w-[120px] h-[90px] rounded-xl overflow-hidden shrink-0 border border-[rgba(255,255,255,0.1)]"
                    style={{ background: "#000" }}>
                    <video ref={videoRef} className="w-full h-full object-cover" playsInline muted autoPlay
                        style={{ display: (phase === "countdown" || phase === "scanning") ? "block" : "none" }} />
                    {(phase === "idle" || phase === "done" || phase === "error") && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                            {phase === "done" && seed
                                ? <><span className="text-3xl">{seed.emoji}</span><span className="text-[9px] font-mono" style={{ color: seed.color }}>{seed.label}</span></>
                                : <><Camera className="w-6 h-6 text-[rgba(255,255,255,0.3)]" /><span className="text-[8px] text-[rgba(255,255,255,0.2)] font-mono">{camAllowed === false ? "CAM DENIED" : "LOADING..."}</span></>
                            }
                        </div>
                    )}
                    {phase === "countdown" && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                            <span className="text-5xl font-black text-white tabular-nums">{countdown}</span>
                        </div>
                    )}
                    {phase === "scanning" && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                            <Loader2 className="w-7 h-7 animate-spin text-[#00f0ff]" />
                        </div>
                    )}
                </div>
                <canvas ref={canvasRef} className="hidden" />

                {/* Info */}
                <div className="flex-1">
                    <div className="text-[9px] font-mono tracking-widest text-[rgba(255,255,255,0.3)] uppercase mb-1">AUTO MOOD DETECTOR</div>
                    {phase === "done" && seed && (
                        <div className="flex items-center gap-2 mb-2">
                            <div className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-widest"
                                style={{ background: `${seed.color}18`, color: seed.color, border: `1px solid ${seed.color}40` }}>
                                {seed.emoji} {seed.label} DETECTED
                            </div>
                        </div>
                    )}
                    {phase === "countdown" && (
                        <p className="text-xs text-[#00f0ff] font-mono tracking-widest mb-2">
                            Scanning in {countdown}s — hold still!
                        </p>
                    )}
                    {phase === "scanning" && (
                        <p className="text-xs text-[rgba(255,255,255,0.5)] font-mono tracking-widest mb-2">AI analysing...</p>
                    )}
                    {phase === "error" && (
                        <p className="text-xs text-red-400 font-mono mb-2">{camAllowed === false ? "Camera permission denied." : "Scan failed."}</p>
                    )}
                    <p className="text-[10px] text-[rgba(255,255,255,0.25)] font-mono">Auto re-scans every 90s</p>

                    {/* Manual controls */}
                    <div className="flex items-center gap-2 mt-3">
                        <button onClick={() => startScan()}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-widest transition-all hover:scale-105"
                            style={{ background: "rgba(0,240,255,0.08)", border: "1px solid rgba(0,240,255,0.3)", color: "#00f0ff" }}>
                            <Camera className="w-3 h-3" /> SCAN NOW
                        </button>
                        <button onClick={() => setManualMode(m => !m)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-widest transition-all hover:scale-105 text-[rgba(255,255,255,0.4)]"
                            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                            <CameraOff className="w-3 h-3" /> MANUAL
                        </button>
                    </div>

                    {/* Manual mood override */}
                    {manualMode && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                            {EMOTIONS.map(em => {
                                const es = EMOTION_SEEDS[em];
                                return (
                                    <button key={em} onClick={() => onResult(em, EMOTION_SEEDS[em].videoId)}
                                        className="px-2 py-1 rounded-lg text-[9px] font-bold tracking-widest transition-all hover:scale-105"
                                        style={{ background: `${es.color}12`, border: `1px solid ${es.color}40`, color: es.color }}>
                                        {es.emoji} {es.label}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

/* ══════════════════════════════════════════════════════════
   DASHBOARD PAGE
   ══════════════════════════════════════════════════════════ */
export default function DashboardPage() {
    const {
        detectedEmotion, currentSongId, songIndex, isPlaying,
        currentTime, duration, repeatMode, seed, currentQueue,
        applyEmotion, togglePlay, handleNext, handlePrev,
        handleShuffle, handleRepeat, handleSeek, formatTime,
    } = usePlayer();

    const [dropdownOpen, setDropdownOpen] = useState(false);

    // progress bar seek from click event
    const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        handleSeek(ratio);
    };

    const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

    return (
        <div className="min-h-screen relative overflow-hidden" style={{ background: "#0d0d0f" }}>
            {/* BG blobs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
                style={{ background: `radial-gradient(circle, ${seed.color}18 0%, transparent 70%)`, transform: "translate(30%,-30%)", transition: "background 1s" }} />
            <div className="absolute bottom-0 left-[5%] w-[500px] h-[500px] rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(176,38,255,0.07) 0%, transparent 70%)" }} />
            <div className="absolute inset-0 pointer-events-none opacity-30" style={{
                backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
            }} />

            {/* Content */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 px-6 md:px-14 pt-16 pb-32 max-w-[1600px] mx-auto"
                onClick={() => setDropdownOpen(false)}>

                {/* LEFT — Player + Emotion scanner */}
                <div className="lg:col-span-7 flex flex-col gap-6">

                    {/* Player card */}
                    <div className="glass-panel rounded-2xl p-8 relative overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
                        <div className="flex flex-col md:flex-row gap-6 items-center">
                            {/* Info + controls */}
                            <div className="flex-1 w-full max-w-[340px]">
                                <div className="text-[9px] text-[rgba(255,255,255,0.35)] tracking-[0.25em] uppercase mb-2 font-mono">NOW PLAYING</div>

                                {/* Mood dropdown */}
                                <div className="flex items-center gap-3 mb-4 flex-wrap" onClick={e => e.stopPropagation()}>
                                    <div className="text-[9px] text-[rgba(255,255,255,0.4)] font-mono tracking-widest uppercase">MOOD:</div>
                                    <EmotionDropdown current={detectedEmotion} onChange={em => applyEmotion(em)} />
                                </div>

                                <h2 className="text-xl font-black tracking-widest leading-tight text-white mb-1 uppercase">
                                    SYNTH WAVE NIGHT //<br />EMOTUNE
                                </h2>
                                <p className="text-xs text-[rgba(255,255,255,0.4)] font-mono tracking-widest uppercase mb-1">ARTIST</p>
                                <p className="text-sm font-bold tracking-widest uppercase text-white mb-4">
                                    VOLT <span className="text-[rgba(255,255,255,0.4)] mx-1">//</span> RETRO
                                    <span className="text-[rgba(255,255,255,0.4)] mx-1">//</span> 320kbps
                                </p>

                                {/* Track counter */}
                                <div className="text-[9px] font-mono tracking-widest mb-3"
                                    style={{ color: "rgba(255,255,255,0.25)" }}>
                                    TRACK <span style={{ color: seed.color }}>{songIndex + 1}</span> / {currentQueue.length}
                                    <span className="ml-1 text-[rgba(255,255,255,0.15)]">· Telugu priority</span>
                                </div>

                                {/* ── Controls row ── */}
                                <div className="flex items-center gap-3 mb-5">
                                    <button onClick={handlePrev}
                                        className="flex flex-col items-center gap-1 text-[rgba(255,255,255,0.45)] hover:text-white transition-all hover:scale-110 group">
                                        <div className="w-10 h-10 rounded-full flex items-center justify-center border border-[rgba(255,255,255,0.1)] group-hover:border-[rgba(255,255,255,0.3)] transition-all">
                                            <SkipBack className="w-4 h-4 fill-current" />
                                        </div>
                                        <span className="text-[7px] tracking-widest">PREV</span>
                                    </button>

                                    <button onClick={togglePlay}
                                        className="flex flex-col items-center gap-1 text-white transition-all hover:scale-110">
                                        <div className="w-14 h-14 rounded-full flex items-center justify-center transition-all"
                                            style={{ background: seed.color, boxShadow: `0 0 25px ${seed.color}70` }}>
                                            {isPlaying
                                                ? <Pause className="w-6 h-6 text-black fill-current" />
                                                : <Play className="w-6 h-6 ml-0.5 text-black fill-current" />}
                                        </div>
                                        <span className="text-[8px] tracking-widest font-bold">{isPlaying ? "PAUSE" : "PLAY"}</span>
                                    </button>

                                    <button onClick={handleNext}
                                        className="flex flex-col items-center gap-1 text-[rgba(255,255,255,0.45)] hover:text-white transition-all hover:scale-110 group">
                                        <div className="w-10 h-10 rounded-full flex items-center justify-center border border-[rgba(255,255,255,0.1)] group-hover:border-[rgba(255,255,255,0.3)] transition-all">
                                            <SkipForward className="w-4 h-4 fill-current" />
                                        </div>
                                        <span className="text-[7px] tracking-widest">NEXT</span>
                                    </button>

                                    <div className="w-px h-7 bg-[rgba(255,255,255,0.1)]" />

                                    <button onClick={handleShuffle}
                                        className="flex flex-col items-center gap-1 text-[rgba(255,255,255,0.35)] hover:text-white transition-all hover:scale-110">
                                        <div className="w-8 h-8 flex items-center justify-center"><Shuffle className="w-4 h-4" /></div>
                                        <span className="text-[7px] tracking-widest">SHUFFLE</span>
                                    </button>

                                    <button onClick={handleRepeat}
                                        className="flex flex-col items-center gap-1 transition-all hover:scale-110"
                                        style={{ color: repeatMode ? seed.color : "rgba(255,255,255,0.35)" }}>
                                        <div className="w-8 h-8 flex items-center justify-center relative">
                                            <Repeat className="w-4 h-4" />
                                            {repeatMode && <div className="absolute -bottom-0.5 w-1 h-1 rounded-full" style={{ background: seed.color }} />}
                                        </div>
                                        <span className="text-[7px] tracking-widest">REPEAT</span>
                                    </button>
                                </div>

                                {/* ── Seek / Progress bar ── */}
                                <div className="w-full">
                                    {/* Time row */}
                                    <div className="flex items-center justify-between mb-1.5">
                                        <span className="text-[10px] font-mono font-bold tabular-nums" style={{ color: seed.color }}>
                                            {formatTime(currentTime)}
                                        </span>
                                        <div className="flex items-center gap-2">
                                            {/* Live / Paused indicator */}
                                            <div className="flex items-end gap-[2px] h-3">
                                                {[60, 100, 75, 90, 55].map((h, i) => (
                                                    <div key={i} className="w-[2px] rounded-t-sm"
                                                        style={{
                                                            height: `${h * 0.12}rem`,
                                                            background: seed.color,
                                                            animation: isPlaying ? `bounce 0.7s infinite ${i * 0.1}s` : "none",
                                                            opacity: isPlaying ? 0.9 : 0.15,
                                                        }} />
                                                ))}
                                            </div>
                                        </div>
                                        <span className="text-[10px] font-mono tabular-nums text-[rgba(255,255,255,0.35)]">
                                            {formatTime(duration)}
                                        </span>
                                    </div>

                                    {/* Seek bar */}
                                    <div onClick={handleProgressClick}
                                        className="relative h-[6px] w-full rounded-full cursor-pointer group"
                                        style={{ background: "rgba(255,255,255,0.08)" }}>
                                        {/* Fill */}
                                        <div className="absolute left-0 top-0 h-full rounded-full"
                                            style={{
                                                width: `${progressPct}%`,
                                                background: `linear-gradient(90deg, ${seed.color}99, ${seed.color})`,
                                                boxShadow: `0 0 8px ${seed.color}80`,
                                                transition: "width 0.4s linear",
                                            }} />
                                        {/* Buffer ghost */}
                                        <div className="absolute left-0 top-0 h-full rounded-full opacity-20"
                                            style={{ width: `${Math.min(100, progressPct + 8)}%`, background: seed.color }} />
                                        {/* Thumb */}
                                        <div className="absolute top-1/2 -translate-y-1/2 -ml-1.5 w-3.5 h-3.5 rounded-full opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100"
                                            style={{
                                                left: `${progressPct}%`,
                                                background: "white",
                                                boxShadow: `0 0 8px ${seed.color}, 0 0 16px ${seed.color}80`,
                                            }} />
                                    </div>
                                </div>
                            </div>

                            {/* Vinyl */}
                            <VinylRecord isPlaying={isPlaying} emotionColor={seed.color} />
                        </div>
                    </div>

                    {/* Auto Webcam Detector */}
                    <AutoEmotionDetector onResult={(emotion, songId) => applyEmotion(emotion, songId)} />
                </div>

                {/* RIGHT — Playlist */}
                <div className="lg:col-span-5">
                    <div className="mb-6">
                        <h3 className="text-xl font-black tracking-widest text-white">DYNAMIC PLAYLIST</h3>
                        <p className="text-sm text-[rgba(255,255,255,0.5)] tracking-[0.2em] uppercase font-mono mt-1">MOOD-BASED TUNES</p>
                    </div>
                    <div className="space-y-4 relative">
                        <div className="absolute left-[36px] top-0 bottom-0 w-px bg-gradient-to-b from-[rgba(255,255,255,0.1)] via-[rgba(255,255,255,0.05)] to-transparent hidden lg:block" />
                        {PLAYLIST.map((item, i) => (
                            <TrackItem key={i} item={item} isActive={item.active} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
