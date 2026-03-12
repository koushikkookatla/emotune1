"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { Settings, User, Bell, Shield, PaintBucket, LogOut, CheckCircle, Music2, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const STORAGE_KEY = "emotune_settings";

type SettingsState = {
    neonGlow: boolean;
    visualizers: boolean;
    newMusicAlerts: boolean;
    cameraAccess: boolean;
};

const defaultSettings: SettingsState = {
    neonGlow: true,
    visualizers: true,
    newMusicAlerts: false,
    cameraAccess: true,
};

function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
    return (
        <button
            onClick={() => onChange(!value)}
            className="w-12 h-6 rounded-full flex items-center p-1 transition-all duration-300"
            style={{ background: value ? "#00f0ff" : "rgba(255,255,255,0.15)", boxShadow: value ? "0 0 12px rgba(0,240,255,0.5)" : "none" }}
        >
            <div className="w-4 h-4 rounded-full bg-white shadow-md transition-transform duration-300"
                style={{ transform: value ? "translateX(24px)" : "translateX(0)" }} />
        </button>
    );
}

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState("profile");
    const [settings, setSettings] = useState<SettingsState>(defaultSettings);
    const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">("idle");
    const router = useRouter();
    const { user, logout } = useAuth();

    // Music preferences
    const ALL_LANGS = ["Telugu", "Hindi", "English", "Tamil", "Kannada", "Malayalam", "Punjabi", "Bengali", "Korean", "Japanese", "Spanish", "French", "Arabic", "Chinese", "Portuguese"];
    const ALL_ARTISTS = [
        // Telugu
        "S.P. Balasubrahmanyam", "Sid Sriram", "Anirudh", "Thaman S", "Devi Sri Prasad", "Ghantasala", "Harris Jayaraj", "Ilaiyaraaja",
        // Hindi
        "Arijit Singh", "Shreya Ghoshal", "Lata Mangeshkar", "Kishore Kumar", "Mohammed Rafi", "Sonu Nigam", "Neha Kakkar", "A.R. Rahman", "Armaan Malik",
        // English
        "Taylor Swift", "The Weeknd", "Billie Eilish", "Ed Sheeran", "Adele", "Eminem", "Queen", "Michael Jackson", "Coldplay", "Olivia Rodrigo",
        // Other
        "BTS", "BLACKPINK", "Bad Bunny", "Shakira", "Jay Chou", "Amr Diab", "Diljit Dosanjh",
    ];
    const [prefLangs, setPrefLangs] = useState<string[]>(["Telugu", "Hindi", "English"]);
    const [prefArtists, setPrefArtists] = useState<string[]>([]);
    const [prefSaved, setPrefSaved] = useState(false);

    // Load settings + preferences from localStorage
    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) setSettings(JSON.parse(stored));
        } catch { /* ignore */ }
        try {
            const p = localStorage.getItem("emotune_prefs");
            if (p) { const pp = JSON.parse(p); setPrefLangs(pp.languages || []); setPrefArtists(pp.artists || []); }
        } catch { /* ignore */ }
    }, []);

    const toggleLang = (l: string) => setPrefLangs(prev => prev.includes(l) ? prev.filter(x => x !== l) : [...prev, l]);
    const toggleArtist = (a: string) => setPrefArtists(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a]);
    const savePrefs = async () => {
        localStorage.setItem("emotune_prefs", JSON.stringify({ languages: prefLangs, artists: prefArtists }));
        // also try to POST to backend if logged in
        setPrefSaved(true);
        setTimeout(() => setPrefSaved(false), 2500);
    };

    const updateSetting = (key: keyof SettingsState, value: boolean) => {
        setSettings(prev => {
            const next = { ...prev, [key]: value };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            return next;
        });
    };

    const handleSaveProfile = async () => {
        setSaveStatus("saving");
        // Simulate save (TODO: wire to PATCH /api/profile when endpoint exists)
        await new Promise(r => setTimeout(r, 800));
        setSaveStatus("saved");
        setTimeout(() => setSaveStatus("idle"), 2500);
    };

    const sections = [
        { id: "profile", title: "Profile", icon: User, color: "text-blue-400" },
        { id: "preferences", title: "Preferences", icon: Music2, color: "text-cyan-400" },
        { id: "appearance", title: "Appearance", icon: PaintBucket, color: "text-purple-400" },
        { id: "notifications", title: "Notifications", icon: Bell, color: "text-orange-400" },
        { id: "privacy", title: "Privacy & Security", icon: Shield, color: "text-green-400" },
    ];

    return (
        <div className="min-h-screen pt-12 p-6 md:px-12 lg:px-24 mx-auto max-w-[1200px] relative pb-32">
            <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-bold tracking-wide mb-2 text-white flex items-center gap-4">
                    <Settings className="w-10 h-10 text-cyan-400" /> SETTINGS
                </h1>
                <p className="text-gray-400 tracking-[0.2em] text-sm uppercase">Manage your EMOTUNE experience</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Navigation */}
                <div className="md:col-span-4 lg:col-span-3 space-y-2">
                    {sections.map((section) => (
                        <button
                            key={section.id}
                            onClick={() => setActiveTab(section.id)}
                            className={`w-full flex items-center gap-4 px-6 py-4 rounded-xl transition-all duration-300 ${activeTab === section.id
                                ? "bg-purple-500/10 border border-purple-500/50 shadow-[0_0_15px_rgba(176,38,255,0.2)]"
                                : "bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10"}`}
                        >
                            <section.icon className={`w-5 h-5 ${section.color}`} />
                            <span className={`text-sm tracking-widest font-bold ${activeTab === section.id ? "text-white" : "text-gray-400"}`}>
                                {section.title}
                            </span>
                        </button>
                    ))}

                    <div className="pt-8">
                        <button
                            onClick={() => { logout(); }}
                            className="w-full flex items-center gap-4 px-6 py-4 rounded-xl border border-red-500/30 bg-red-500/5 text-red-400 hover:bg-red-500/10 transition-colors"
                        >
                            <LogOut className="w-5 h-5" />
                            <span className="text-sm tracking-widest font-bold uppercase">Sign Out</span>
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="md:col-span-8 lg:col-span-9">
                    <GlassCard className="p-8 md:p-10 min-h-[500px]" glow="purple">

                        {activeTab === "profile" && (
                            <>
                                <h2 className="text-2xl font-bold tracking-widest text-white mb-8 border-b border-white/10 pb-4">PROFILE SETTINGS</h2>
                                <div className="space-y-8 max-w-2xl">
                                    <div className="flex items-center gap-6">
                                        <div className="w-24 h-24 rounded-full bg-black/50 border-2 border-purple-500/50 flex items-center justify-center text-4xl text-purple-400 shadow-[inset_0_0_20px_rgba(176,38,255,0.3)]">
                                            {user?.username?.[0]?.toUpperCase() || "U"}
                                        </div>
                                        <div>
                                            <button className="px-6 py-2 border border-purple-500/50 rounded-lg text-sm tracking-widest text-white hover:bg-purple-500/20 transition-colors mb-2">
                                                CHANGE AVATAR
                                            </button>
                                            <p className="text-xs text-gray-500 tracking-wider">JPG, GIF or PNG. Max size of 800K</p>
                                        </div>
                                    </div>

                                    <div className="space-y-5">
                                        <div>
                                            <label className="block text-xs text-gray-400 tracking-[0.2em] mb-2 uppercase">Username</label>
                                            <input type="text" defaultValue={user?.username || "User123"}
                                                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400/50 transition-colors" />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-400 tracking-[0.2em] mb-2 uppercase">Email</label>
                                            <input type="email" defaultValue={user?.email || "user@example.com"}
                                                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400/50 transition-colors" />
                                        </div>
                                    </div>

                                    <div className="pt-6 flex items-center gap-4 justify-end">
                                        {saveStatus === "saved" && (
                                            <div className="flex items-center gap-2 text-green-400 text-sm font-mono">
                                                <CheckCircle className="w-4 h-4" /> Saved!
                                            </div>
                                        )}
                                        <button
                                            onClick={handleSaveProfile}
                                            disabled={saveStatus === "saving"}
                                            className="px-8 py-3 bg-purple-500 hover:bg-purple-400 text-black font-bold tracking-widest rounded-lg shadow-[0_0_15px_rgba(176,38,255,0.5)] transition-all transform hover:-translate-y-1 disabled:opacity-60"
                                        >
                                            {saveStatus === "saving" ? "SAVING..." : "SAVE PROFILE"}
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}

                        {activeTab === "appearance" && (
                            <>
                                <h2 className="text-2xl font-bold tracking-widest text-white mb-8 border-b border-white/10 pb-4">APPEARANCE</h2>
                                <div className="space-y-4 max-w-2xl">
                                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                                        <div>
                                            <h3 className="font-bold tracking-wider text-white mb-1">Neon Glow Effect</h3>
                                            <p className="text-xs text-gray-500 uppercase tracking-widest">Enable high-performance UI glows</p>
                                        </div>
                                        <Toggle value={settings.neonGlow} onChange={v => updateSetting("neonGlow", v)} />
                                    </div>
                                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                                        <div>
                                            <h3 className="font-bold tracking-wider text-white mb-1">Animated Visualizers</h3>
                                            <p className="text-xs text-gray-500 uppercase tracking-widest">Show dynamic audio bars</p>
                                        </div>
                                        <Toggle value={settings.visualizers} onChange={v => updateSetting("visualizers", v)} />
                                    </div>
                                </div>
                            </>
                        )}

                        {activeTab === "notifications" && (
                            <>
                                <h2 className="text-2xl font-bold tracking-widest text-white mb-8 border-b border-white/10 pb-4">NOTIFICATIONS</h2>
                                <div className="space-y-4 max-w-2xl">
                                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
                                        <div>
                                            <h3 className="font-bold tracking-wider text-white mb-1">New Music Alerts</h3>
                                            <p className="text-xs text-gray-500 uppercase tracking-widest">When API syncs new tracks</p>
                                        </div>
                                        <Toggle value={settings.newMusicAlerts} onChange={v => updateSetting("newMusicAlerts", v)} />
                                    </div>
                                </div>
                            </>
                        )}

                        {activeTab === "privacy" && (
                            <>
                                <h2 className="text-2xl font-bold tracking-widest text-white mb-8 border-b border-white/10 pb-4">PRIVACY & SECURITY</h2>
                                <div className="space-y-4 max-w-2xl">
                                    <div className="flex items-center justify-between p-4 rounded-lg border"
                                        style={{ background: settings.cameraAccess ? "rgba(0,240,255,0.06)" : "rgba(255,255,255,0.04)", borderColor: settings.cameraAccess ? "rgba(0,240,255,0.3)" : "rgba(255,255,255,0.1)" }}>
                                        <div>
                                            <h3 className="font-bold tracking-wider mb-1 flex items-center gap-2" style={{ color: settings.cameraAccess ? "#00f0ff" : "rgba(255,255,255,0.6)" }}>
                                                <Shield className="w-4 h-4" /> Camera Access
                                            </h3>
                                            <p className="text-xs text-gray-400 uppercase tracking-widest leading-relaxed">
                                                Allow Emotune to scan your face for mood detection
                                            </p>
                                        </div>
                                        <Toggle value={settings.cameraAccess} onChange={v => updateSetting("cameraAccess", v)} />
                                    </div>
                                </div>
                            </>
                        )}
                    </GlassCard>
                </div>
            </div>
        </div>
    );
}
