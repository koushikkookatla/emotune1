"use client";

import { Search, Moon, Zap, Headphones, Smile, TrendingUp, Sparkles, Gift, Loader2, Play, Pause, X, Music } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { useAuth } from "@/context/AuthContext";
import YouTube from "react-youtube";

const CATEGORIES = [
    { id: "chill", title: "CHILL GROOVES", desc: "Deep, Obsidian Calm", icon: Moon, color: "#60a5fa", glowColor: "rgba(96,165,250,0.4)", borderColor: "rgba(96,165,250,0.35)", bgColor: "rgba(96,165,250,0.08)", query: "chill grooves lofi" },
    { id: "energy", title: "ENERGY BOOST", desc: "Electric Violet Pulse", icon: Zap, color: "#b026ff", glowColor: "rgba(176,38,255,0.4)", borderColor: "rgba(176,38,255,0.35)", bgColor: "rgba(176,38,255,0.08)", query: "energy boost workout music" },
    { id: "focus", title: "FOCUS BEATS", desc: "Soft Amber Study", icon: Headphones, color: "#fb923c", glowColor: "rgba(251,146,60,0.4)", borderColor: "rgba(251,146,60,0.35)", bgColor: "rgba(251,146,60,0.08)", query: "focus study beats ambient" },
    { id: "joy", title: "JOYFUL RHYTHMS", desc: "Neon Teal Joy", icon: Smile, color: "#00f0ff", glowColor: "rgba(0,240,255,0.4)", borderColor: "rgba(0,240,255,0.35)", bgColor: "rgba(0,240,255,0.08)", query: "happy joyful upbeat music" },
    { id: "charts", title: "EXPLORE CHARTS", desc: "Top Hits & Viral", icon: TrendingUp, color: "#c084fc", glowColor: "rgba(192,132,252,0.4)", borderColor: "rgba(192,132,252,0.35)", bgColor: "rgba(192,132,252,0.08)", query: "top charts hits 2024" },
    { id: "releases", title: "NEW RELEASES", desc: "Fresh Soundscapes", icon: Sparkles, color: "#00f0ff", glowColor: "rgba(0,240,255,0.4)", borderColor: "rgba(0,240,255,0.35)", bgColor: "rgba(0,240,255,0.08)", query: "new music releases 2024", isNew: true },
    { id: "party", title: "PARTY VIBES", desc: "Dance All Night", icon: Gift, color: "#f472b6", glowColor: "rgba(244,114,182,0.4)", borderColor: "rgba(244,114,182,0.35)", bgColor: "rgba(244,114,182,0.08)", query: "party dance music hits" },
    { id: "sleep", title: "SLEEP SOUNDS", desc: "Peaceful Dreams", icon: Moon, color: "#818cf8", glowColor: "rgba(129,140,248,0.4)", borderColor: "rgba(129,140,248,0.35)", bgColor: "rgba(129,140,248,0.08)", query: "sleep sounds peaceful ambient" },
];

type SearchResult = {
    videoId: string;
    title: string;
    channel: string;
    thumbnail: string;
};

type NowPlaying = { videoId: string; title: string; channel: string } | null;

export default function SearchPage() {
    const { token } = useAuth();
    const [searchQuery, setSearchQuery] = useState("");
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [displayedQuery, setDisplayedQuery] = useState("");
    const [nowPlaying, setNowPlaying] = useState<NowPlaying>(null);
    const [playerState, setPlayerState] = useState(0); // 0=stopped,1=playing,2=paused
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const playerRef = useRef<any>(null);

    const isPlaying = playerState === 1;

    // ---- Search (debounced) ----
    const doSearch = useCallback(async (q: string) => {
        if (!q.trim()) { setResults([]); setDisplayedQuery(""); return; }
        setIsSearching(true);
        setDisplayedQuery(q);
        try {
            const headers: Record<string, string> = {};
            if (token) headers["Authorization"] = `Bearer ${token}`;
            const res = await fetch(`http://127.0.0.1:8000/api/search?q=${encodeURIComponent(q)}`, { headers });
            if (!res.ok) throw new Error("offline");
            const data: SearchResult[] = await res.json();
            setResults(data);
        } catch {
            // fallback: filter categories
            const ql = q.toLowerCase();
            const mock: SearchResult[] = CATEGORIES
                .filter(c => c.title.toLowerCase().includes(ql) || c.query.toLowerCase().includes(ql))
                .map(c => ({
                    videoId: "jfKfPfyJRdk",
                    title: c.title,
                    channel: c.desc,
                    thumbnail: `https://img.youtube.com/vi/jfKfPfyJRdk/mqdefault.jpg`,
                }));
            setResults(mock.length > 0 ? mock : []);
        } finally {
            setIsSearching(false);
        }
    }, [token]);

    useEffect(() => {
        const timer = setTimeout(() => doSearch(searchQuery), 500);
        return () => clearTimeout(timer);
    }, [searchQuery, doSearch]);

    // ---- Play a track ----
    const playTrack = (r: SearchResult) => {
        setNowPlaying({ videoId: r.videoId, title: r.title, channel: r.channel });
    };

    const togglePlay = () => {
        if (!playerRef.current) return;
        isPlaying ? playerRef.current.pauseVideo() : playerRef.current.playVideo();
    };

    const stopPlayer = () => {
        playerRef.current?.stopVideo();
        setNowPlaying(null);
        setPlayerState(0);
    };

    // ---- Category click → pre-fill search ----
    const handleCategoryClick = (cat: typeof CATEGORIES[0]) => {
        setSearchQuery(cat.query);
    };

    const displayList = results.length > 0 ? results : [];

    return (
        <div className="min-h-screen relative overflow-hidden" style={{ background: "#0d0d0f" }}>
            {/* Aurora blobs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgba(176,38,255,0.18) 0%, transparent 70%)" }} />
                <div className="absolute bottom-[-10%] right-[10%] w-[400px] h-[400px] rounded-full" style={{ background: "radial-gradient(circle, rgba(0,200,100,0.12) 0%, transparent 70%)" }} />
                <div className="absolute top-[20%] left-[-5%] w-[350px] h-[350px] rounded-full" style={{ background: "radial-gradient(circle, rgba(96,165,250,0.1) 0%, transparent 70%)" }} />
            </div>

            {/* Hidden YouTube player */}
            {nowPlaying && (
                <div className="hidden">
                    <YouTube
                        videoId={nowPlaying.videoId}
                        opts={{ height: "1", width: "1", playerVars: { autoplay: 1, controls: 0, rel: 0, modestbranding: 1 } }}
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        onReady={(e: any) => { playerRef.current = e.target; e.target.playVideo(); }}
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        onStateChange={(e: any) => setPlayerState(e.data)}
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        onError={(e: any) => { if (e.data === 150 || e.data === 101) stopPlayer(); }}
                    />
                </div>
            )}

            {/* Main content */}
            <div className="relative z-10 px-8 md:px-16 pt-16 pb-40 max-w-[1200px] mx-auto">

                {/* Headline */}
                <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-8 leading-none">
                    What are you looking for?
                </h1>

                {/* Search Bar */}
                <div className="relative max-w-4xl mb-10">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-[rgba(255,255,255,0.4)]">
                        <Search className="w-5 h-5" />
                    </div>
                    {isSearching && (
                        <div className="absolute inset-y-0 right-0 pr-5 flex items-center pointer-events-none text-[rgba(255,255,255,0.4)]">
                            <Loader2 className="w-5 h-5 animate-spin" />
                        </div>
                    )}
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full py-5 pl-14 pr-6 rounded-2xl text-white text-base placeholder-[rgba(255,255,255,0.3)] focus:outline-none transition-all"
                        placeholder="Search artists, songs, mood mixes..."
                        style={{
                            background: "rgba(255,255,255,0.055)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            backdropFilter: "blur(20px)",
                        }}
                        onFocus={(e) => { e.target.style.borderColor = "rgba(0,240,255,0.4)"; e.target.style.boxShadow = "0 0 20px rgba(0,240,255,0.1)"; }}
                        onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none"; }}
                    />
                </div>

                {/* Status label */}
                {displayedQuery && (
                    <div className="mb-5 text-sm text-[rgba(255,255,255,0.5)] tracking-wider font-mono">
                        {isSearching ? "Searching..." : `${results.length} results for "${displayedQuery}"`}
                    </div>
                )}
                {!displayedQuery && (
                    <div className="mb-5 text-xs text-[rgba(255,255,255,0.35)] tracking-widest uppercase font-mono">
                        Browse Categories — click to search
                    </div>
                )}

                {/* Category Grid (shown when no search yet) */}
                {!displayedQuery && (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-10">
                        {CATEGORIES.map((cat, i) => {
                            const Icon = cat.icon;
                            return (
                                <button
                                    key={i}
                                    onClick={() => handleCategoryClick(cat)}
                                    className="category-card relative overflow-hidden text-left transition-all duration-300 hover:scale-[1.02]"
                                    style={{ borderColor: "rgba(255,255,255,0.07)" }}
                                >
                                    <div className="w-14 h-14 rounded-full flex items-center justify-center shrink-0 relative"
                                        style={{ border: `2px solid ${cat.borderColor}`, background: cat.bgColor, boxShadow: `0 0 20px ${cat.glowColor}` }}>
                                        {cat.isNew
                                            ? <span className="text-[9px] font-black tracking-wider" style={{ color: cat.color }}>NEW</span>
                                            : <Icon className="w-6 h-6" style={{ color: cat.color }} />}
                                    </div>
                                    <div>
                                        <h3 className="font-black tracking-widest text-sm text-white leading-tight mb-0.5">{cat.title}</h3>
                                        <p className="text-xs text-[rgba(255,255,255,0.45)] tracking-wide">{cat.desc}</p>
                                    </div>
                                    <div className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                                        style={{ boxShadow: `inset 0 0 30px ${cat.glowColor}`, border: `1px solid ${cat.borderColor}` }} />
                                </button>
                            );
                        })}
                    </div>
                )}

                {/* Search Results */}
                {displayList.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                        {displayList.map((r, i) => {
                            const isActive = nowPlaying?.videoId === r.videoId;
                            return (
                                <button
                                    key={i}
                                    onClick={() => playTrack(r)}
                                    className="group relative overflow-hidden text-left transition-all duration-300 rounded-2xl hover:scale-[1.02]"
                                    style={{
                                        background: isActive ? "rgba(0,240,255,0.06)" : "rgba(255,255,255,0.032)",
                                        border: isActive ? "1px solid rgba(0,240,255,0.4)" : "1px solid rgba(255,255,255,0.07)",
                                        backdropFilter: "blur(24px)",
                                        boxShadow: isActive ? "0 0 25px rgba(0,240,255,0.15)" : "0 8px 40px rgba(0,0,0,0.6)",
                                        padding: "1rem",
                                    }}
                                >
                                    {/* Thumbnail */}
                                    <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-3 bg-black/40">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={r.thumbnail} alt={r.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                                        {/* Play overlay */}
                                        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${isActive ? "opacity-100 bg-black/40" : "opacity-0 group-hover:opacity-100 bg-black/50"}`}>
                                            <div className="w-12 h-12 rounded-full flex items-center justify-center"
                                                style={{ background: "rgba(0,240,255,0.9)", boxShadow: "0 0 20px rgba(0,240,255,0.5)" }}>
                                                {isActive && isPlaying
                                                    ? <Pause className="w-5 h-5 text-black fill-current" onClick={(e) => { e.stopPropagation(); togglePlay(); }} />
                                                    : <Play className="w-5 h-5 ml-0.5 text-black fill-current" />}
                                            </div>
                                        </div>
                                        {isActive && (
                                            <div className="absolute top-2 left-2 flex items-center gap-1">
                                                {[40, 80, 60, 100, 70].map((h, j) => (
                                                    <div key={j} className="w-0.5 rounded-t-sm" style={{ height: `${h * 0.14}rem`, background: "#00f0ff", animation: isPlaying ? `bounce 0.8s infinite ${j * 0.15}s` : "none" }} />
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Info */}
                                    <div className="flex items-start gap-2">
                                        <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: "rgba(0,240,255,0.1)", border: "1px solid rgba(0,240,255,0.2)" }}>
                                            <Music className="w-4 h-4 text-[#00f0ff]" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-bold tracking-wide text-sm text-white leading-tight mb-0.5 truncate" style={{ color: isActive ? "#00f0ff" : "white" }}>
                                                {r.title}
                                            </h3>
                                            <p className="text-xs text-[rgba(255,255,255,0.45)] tracking-wide truncate">{r.channel}</p>
                                        </div>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                )}

                {/* No results */}
                {displayedQuery && !isSearching && displayList.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 glass-panel rounded-2xl opacity-60">
                        <div className="text-4xl mb-4">🔍</div>
                        <div className="text-sm tracking-widest uppercase mb-1">No results found</div>
                        <div className="text-[10px] font-mono text-[rgba(255,255,255,0.4)]">Try a different search term</div>
                    </div>
                )}
            </div>

            {/* Now Playing Bar */}
            {nowPlaying && (
                <div className="fixed bottom-16 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
                    <div className="pointer-events-auto flex items-center gap-4 px-6 py-3 rounded-2xl max-w-xl w-full"
                        style={{
                            background: "rgba(10,12,20,0.95)",
                            border: "1px solid rgba(0,240,255,0.3)",
                            backdropFilter: "blur(30px)",
                            boxShadow: "0 0 40px rgba(0,240,255,0.15), 0 20px 60px rgba(0,0,0,0.8)",
                        }}>
                        {/* Visualiser bars */}
                        <div className="flex items-end gap-[3px] h-6 shrink-0">
                            {[40, 80, 60, 100, 70, 45].map((h, i) => (
                                <div key={i} className="w-[3px] rounded-t-sm"
                                    style={{ height: `${h * 0.22}rem`, background: "#00f0ff", animation: isPlaying ? `bounce 0.8s infinite ${i * 0.12}s` : "none", opacity: isPlaying ? 1 : 0.3 }} />
                            ))}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="text-[9px] font-mono text-[#00f0ff] tracking-widest uppercase mb-0.5">NOW PLAYING</div>
                            <div className="text-sm font-bold text-white truncate tracking-wide">{nowPlaying.title}</div>
                            <div className="text-[10px] text-[rgba(255,255,255,0.45)] truncate">{nowPlaying.channel}</div>
                        </div>
                        <button onClick={togglePlay}
                            className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110 shrink-0"
                            style={{ background: "rgba(0,240,255,0.15)", border: "1px solid rgba(0,240,255,0.4)" }}>
                            {isPlaying ? <Pause className="w-4 h-4 text-[#00f0ff] fill-current" /> : <Play className="w-4 h-4 ml-0.5 text-[#00f0ff] fill-current" />}
                        </button>
                        <button onClick={stopPlayer}
                            className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110 shrink-0"
                            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                            <X className="w-4 h-4 text-[rgba(255,255,255,0.5)]" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
