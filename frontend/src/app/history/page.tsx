"use client";

import { Play, Pause, Shuffle, Repeat, Moon, Zap, Headphones, Smile } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import YouTube from "react-youtube";

/* ---- Vinyl Record ---- */
const VinylRecord = ({ isPlaying, color = "#00f0ff" }: { isPlaying: boolean; color?: string }) => (
    <div className="relative w-[220px] h-[220px] shrink-0 select-none">
        <div className="absolute inset-0 rounded-full blur-[40px] pointer-events-none" style={{ background: `${color}18` }} />
        <div className="w-full h-full rounded-full vinyl-disc border-4 border-[#1a1a1a] relative"
            style={{ animation: isPlaying ? "vinyl-spin 4s linear infinite" : "none" }}>
            {[16, 24, 34, 46, 60, 76, 90].map(r => (
                <div key={r} className="absolute inset-0 rounded-full" style={{ margin: `${r}px`, border: "1px solid rgba(255,255,255,0.04)" }} />
            ))}
            <div className="absolute top-1/2 left-1/2 w-24 h-24 -translate-x-1/2 -translate-y-1/2 rounded-full flex flex-col items-center justify-center"
                style={{ background: `radial-gradient(circle at 35% 35%, ${color}, #b026ff, #111)`, boxShadow: `inset 0 0 15px rgba(0,0,0,0.5), 0 0 20px ${color}40`, transition: "background 1s" }}>
                <div className="text-[7px] font-bold tracking-wider text-white/80 mb-1 uppercase">Now Playing</div>
                <div className="text-[11px] font-bold text-white uppercase tracking-widest">Replay</div>
                <div className="text-[7px] text-white/60 tracking-wider mt-1">History</div>
                <div className="absolute w-3 h-3 rounded-full bg-black border border-gray-500" />
            </div>
            <div className="absolute inset-4 rounded-full" style={{ animation: "vinyl-spin 20s linear infinite reverse" }}>
                <svg viewBox="0 0 100 100" className="w-full h-full opacity-25">
                    <defs><path id="hc2" d="M 50,50 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" /></defs>
                    <text fontSize="5.5" fill="white" letterSpacing="3">
                        <textPath href="#hc2">EMOTUNE HISTORY SESSION // EMOTUNE HISTORY SESSION // </textPath>
                    </text>
                </svg>
            </div>
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/0 via-white/3 to-white/7 pointer-events-none" />
        </div>
    </div>
);

/* ---- Track Item ---- */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TrackItem = ({ item, isActive, onPlay }: { item: any; isActive?: boolean; onPlay?: () => void }) => {
    const Icon = item.icon || Play;
    return (
        <div className={`track-item p-4 ${isActive ? "active" : ""} cursor-pointer`} onClick={onPlay}>
            <div className="w-[58px] h-[58px] rounded-full shrink-0 flex items-center justify-center border-2 transition-all"
                style={{ borderColor: isActive ? item.borderColor || "rgba(0,240,255,0.5)" : "rgba(255,255,255,0.1)", background: isActive ? item.bgColor || "rgba(0,240,255,0.08)" : "rgba(0,0,0,0.4)", boxShadow: isActive ? `0 0 20px ${item.glowColor || "rgba(0,240,255,0.2)"}` : "none" }}>
                <Icon className="w-6 h-6" style={{ color: item.color || "#00f0ff" }} />
            </div>
            <div className="flex-1 min-w-0">
                <h4 className="font-bold tracking-widest text-sm mb-0.5 truncate uppercase" style={{ color: isActive ? item.color || "#00f0ff" : "rgba(255,255,255,0.9)" }}>
                    {item.title}
                </h4>
                <p className="text-xs text-[rgba(255,255,255,0.45)] tracking-wide truncate mb-0.5">{item.desc}</p>
                <p className="text-[10px] text-[rgba(255,255,255,0.3)] tracking-widest uppercase font-mono">{item.date}</p>
            </div>
            {isActive && (
                <div className="flex items-end gap-[3px] h-5 ml-2">
                    {[40, 80, 60, 100, 70].map((h, i) => (
                        <div key={i} className="w-1 rounded-t-sm" style={{ height: `${h}%`, background: item.color || "#00f0ff", animation: `bounce 0.8s infinite ${i * 0.15}s` }} />
                    ))}
                </div>
            )}
        </div>
    );
};

const ICON_MAP: Record<string, typeof Moon> = { Moon, Zap, Headphones, Smile };

const FALLBACK = [
    { title: "SERENITY DRIFT", desc: "Calm Mood", date: "2024-05-15 22:30", song_id: "jfKfPfyJRdk", icon: Moon, color: "#60a5fa", glowColor: "rgba(96,165,250,0.3)", borderColor: "rgba(96,165,250,0.4)", bgColor: "rgba(96,165,250,0.08)" },
    { title: "HIGH OCTANE RIDE", desc: "Happy Mood", date: "2024-05-15 10:15", song_id: "ZbZSe6N_BXs", icon: Zap, color: "#b026ff", glowColor: "rgba(176,38,255,0.3)", borderColor: "rgba(176,38,255,0.4)", bgColor: "rgba(176,38,255,0.08)" },
    { title: "CONCENTRATION LOOP", desc: "Neutral Mood", date: "2024-05-15 16:45", song_id: "5qap5aO4i9A", icon: Headphones, color: "#fb923c", glowColor: "rgba(251,146,60,0.3)", borderColor: "rgba(251,146,60,0.4)", bgColor: "rgba(251,146,60,0.08)" },
    { title: "CYBER CITY DREAM", desc: "Happy Mood", date: "2024-05-15 12:00", song_id: "RgKAFK5djSk", icon: Smile, color: "#00f0ff", glowColor: "rgba(0,240,255,0.3)", borderColor: "rgba(0,240,255,0.4)", bgColor: "rgba(0,240,255,0.08)" },
];

export default function HistoryPage() {
    const { token, isAuthenticated } = useAuth();
    const [playerState, setPlayerState] = useState(0);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [historyList, setHistoryList] = useState<any[]>(FALLBACK);
    const [activeIndex, setActiveIndex] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [repeatMode, setRepeatMode] = useState(false);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const playerRef = useRef<any>(null);

    const isPlaying = playerState === 1;
    const currentTrack = historyList[activeIndex] || historyList[0];
    const currentSongId = currentTrack?.song_id || "jfKfPfyJRdk";

    useEffect(() => {
        const fetchHistory = async () => {
            if (!isAuthenticated) { setIsLoading(false); return; }
            try {
                const res = await fetch("http://127.0.0.1:8000/api/history", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (!res.ok) throw new Error("fetch failed");
                const data = await res.json();
                if (data?.length > 0) {
                    // Merge icon from local map
                    const icons = [Moon, Zap, Headphones, Smile];
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    setHistoryList(data.map((item: any, i: number) => ({ ...item, icon: icons[i % icons.length] })));
                }
            } catch {
                // silently use fallback
            } finally {
                setIsLoading(false);
            }
        };
        fetchHistory();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isAuthenticated, token]);

    const togglePlay = useCallback(() => {
        if (!playerRef.current) return;
        isPlaying ? playerRef.current.pauseVideo() : playerRef.current.playVideo();
    }, [isPlaying]);

    const handleShuffle = useCallback(() => {
        const randIdx = Math.floor(Math.random() * historyList.length);
        setActiveIndex(randIdx);
        setTimeout(() => playerRef.current?.playVideo(), 600);
    }, [historyList.length]);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onReady = (e: any) => { playerRef.current = e.target; e.target.playVideo(); };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onStateChange = (e: any) => setPlayerState(e.data);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const onError = (e: any) => { if (e.data === 150 || e.data === 101) handleShuffle(); };

    const ICON_LIST = [Moon, Zap, Headphones, Smile];

    return (
        <div className="min-h-screen relative overflow-hidden" style={{ background: "#0d0d0f" }}>
            {/* Hidden YouTube Player */}
            <div className="hidden">
                <YouTube
                    videoId={currentSongId}
                    opts={{ height: "1", width: "1", playerVars: { autoplay: 1, controls: 0, rel: 0, modestbranding: 1, loop: repeatMode ? 1 : 0, playlist: repeatMode ? currentSongId : undefined } }}
                    onReady={onReady}
                    onStateChange={onStateChange}
                    onError={onError}
                />
            </div>

            {/* Background gradient blobs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(176,38,255,0.12) 0%, transparent 70%)", transform: "translate(30%, -30%)" }} />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(0,240,255,0.06) 0%, transparent 70%)", transform: "translate(-30%, 30%)" }} />
            <div className="absolute inset-0 pointer-events-none opacity-40" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />

            {/* Main Content */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 px-8 md:px-16 pt-16 pb-32">

                {/* LEFT COLUMN — Last Session Card */}
                <div className="lg:col-span-6">
                    <div className="glass-panel rounded-2xl p-6 relative overflow-hidden h-full min-h-[340px]" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
                        <div className="text-[9px] text-[rgba(255,255,255,0.35)] tracking-[0.25em] uppercase mb-2 font-mono">LAST SESSION</div>

                        <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                            <div className="flex-1">
                                <h2 className="text-2xl font-black tracking-widest leading-tight text-white mb-1 uppercase">
                                    {currentTrack?.title || "RETRO SYNTH MEMORIES"}
                                </h2>
                                <div className="mt-4">
                                    <div className="text-[9px] text-[rgba(255,255,255,0.35)] tracking-widest uppercase mb-0.5">MOOD</div>
                                    <p className="text-sm font-bold tracking-widest uppercase" style={{ color: currentTrack?.color || "#00f0ff" }}>
                                        {currentTrack?.desc || "Ambient Session"}
                                    </p>
                                    <p className="text-[10px] text-[rgba(255,255,255,0.4)] mt-1 font-mono">{currentTrack?.date || "—"}</p>
                                </div>

                                {/* Controls */}
                                <div className="flex items-center gap-5 mt-6">
                                    <button onClick={togglePlay} className="flex flex-col items-center gap-1.5 text-white transition-all hover:scale-110">
                                        <div className="w-11 h-11 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/10 transition-all hover:border-white/60">
                                            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 ml-0.5 fill-current" />}
                                        </div>
                                        <span className="text-[8px] tracking-widest opacity-60">{isPlaying ? "PAUSE" : "PLAY"}</span>
                                    </button>
                                    <button onClick={handleShuffle} className="flex flex-col items-center gap-1.5 text-[rgba(255,255,255,0.4)] hover:text-white transition-all hover:scale-110">
                                        <div className="w-11 h-11 flex items-center justify-center"><Shuffle className="w-4 h-4" /></div>
                                        <span className="text-[8px] tracking-widest">SHUFFLE</span>
                                    </button>
                                    <button onClick={() => setRepeatMode(r => !r)}
                                        className="flex flex-col items-center gap-1.5 transition-all hover:scale-110"
                                        style={{ color: repeatMode ? "#00f0ff" : "rgba(255,255,255,0.4)" }}>
                                        <div className="w-11 h-11 flex items-center justify-center relative">
                                            <Repeat className="w-4 h-4" />
                                            {repeatMode && <div className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-[#00f0ff]" />}
                                        </div>
                                        <span className="text-[8px] tracking-widest">REPEAT</span>
                                    </button>
                                </div>
                            </div>

                            {/* Vinyl */}
                            <VinylRecord isPlaying={isPlaying} color={currentTrack?.color} />
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN — History List */}
                <div className="lg:col-span-6">
                    <div className="mb-5">
                        <h3 className="text-xl font-black tracking-widest text-white">LISTENING HISTORY</h3>
                        <p className="text-sm text-[rgba(255,255,255,0.4)] tracking-[0.2em] uppercase font-mono mt-1">
                            TRACK LIST {isLoading && <span className="animate-pulse text-[#00f0ff]">(SYNCING...)</span>}
                        </p>
                    </div>

                    {historyList.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 glass-panel rounded-2xl opacity-60">
                            <div className="text-4xl mb-4">🎵</div>
                            <div className="text-sm tracking-widest uppercase mb-1">No History Yet</div>
                            <div className="text-[10px] font-mono text-[rgba(255,255,255,0.4)]">Start listening to build your history</div>
                        </div>
                    ) : (
                        <div className="space-y-3 relative">
                            <div className="absolute left-[40px] top-0 bottom-0 w-px bg-gradient-to-b from-[rgba(255,255,255,0.12)] via-[rgba(255,255,255,0.06)] to-transparent hidden lg:block" />
                            {historyList.map((item, i) => (
                                <TrackItem
                                    key={i}
                                    item={{ ...item, icon: item.icon || ICON_LIST[i % ICON_LIST.length] }}
                                    isActive={i === activeIndex}
                                    onPlay={() => {
                                        setActiveIndex(i);
                                        // give time for videoId state to update then autoplay triggers
                                        setTimeout(() => playerRef.current?.playVideo(), 600);
                                    }}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
