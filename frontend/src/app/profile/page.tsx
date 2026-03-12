"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { User, ShieldAlert, Sparkles, Smartphone, Library, LogIn } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {
    const { user, isAuthenticated, logout } = useAuth();

    const lockedFeatures = [
        { icon: Sparkles, title: "Emotion AI", desc: "Advanced mood-based song curation" },
        { icon: Library, title: "Custom Playlists", desc: "Save and organize your favorite tracks" },
        { icon: Smartphone, title: "Device Sync", desc: "Access your history across all platforms" },
    ];

    return (
        <div className="min-h-screen pt-12 pb-32 p-6 md:px-12 relative flex flex-col items-center justify-center overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/4 w-[40vw] h-[40vh] bg-purple-500/10 rounded-full blur-[120px] -translate-y-1/2" />
            <div className="absolute top-1/2 right-1/4 w-[40vw] h-[40vh] bg-cyan-500/10 rounded-full blur-[120px] -translate-y-1/2" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="w-full max-w-4xl z-10"
            >
                {/* Header Warning or Welcome */}
                {!isAuthenticated ? (
                    <div className="flex items-center justify-center gap-3 mb-8 bg-purple-500/10 border border-purple-500/30 text-purple-400 py-3 px-6 rounded-full w-fit mx-auto shadow-[0_0_20px_rgba(176,38,255,0.2)]">
                        <ShieldAlert className="w-5 h-5" />
                        <span className="font-mono text-sm tracking-widest font-bold">GUEST SESSION ACTIVE</span>
                    </div>
                ) : (
                    <div className="flex items-center justify-center gap-3 mb-8 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 py-3 px-6 rounded-full w-fit mx-auto shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                        <Sparkles className="w-5 h-5" />
                        <span className="font-mono text-sm tracking-widest font-bold">VERIFIED NEURAL LINK</span>
                    </div>
                )}

                <GlassCard className="w-full p-8 md:p-12" glow="purple">
                    <div className="flex flex-col md:flex-row gap-12 items-center md:items-start">
                        {/* Avatar & Basic Info */}
                        <div className="flex flex-col items-center text-center space-y-4 md:w-1/3">
                            <div className="w-40 h-40 rounded-full glass-panel border-4 border-purple-500/40 flex items-center justify-center shadow-[0_0_30px_rgba(176,38,255,0.3)] relative overflow-hidden group">
                                <div className="absolute inset-0 bg-purple-500/20 group-hover:bg-purple-500/30 transition-colors" />
                                <User className="w-20 h-20 text-gray-300 relative z-10" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold tracking-widest text-white mt-4 drop-shadow-md">{isAuthenticated ? user?.username : "GUEST_USER"}</h1>
                                <p className="text-xs text-gray-400 tracking-[0.2em] font-mono mt-2 uppercase">ID: {isAuthenticated ? user?.id.substring(0, 8) + "..." : "TMP_XXXX"}</p>
                                {isAuthenticated && <p className="text-[10px] text-cyan-400 tracking-[0.2em] font-mono mt-1">{user?.email}</p>}
                            </div>
                        </div>

                        {/* Locked Features */}
                        <div className="md:w-2/3 w-full border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-12">
                            <div className="mb-8 text-center md:text-left">
                                <h2 className="text-sm font-bold tracking-[0.2em] text-gray-400 uppercase mb-2">Account Status</h2>
                                <p className="text-2xl text-white tracking-wider font-light">
                                    You are experiencing <span className="text-cyan-400 font-bold">EMOTUNE</span> locally.
                                </p>
                            </div>

                            <div className="space-y-4 mb-10">
                                <h3 className="text-[10px] text-purple-400 tracking-[0.3em] font-bold uppercase mb-4">Features Unlocked at Signup</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    {lockedFeatures.map((feature, idx) => (
                                        <div key={idx} className="glass-panel bg-black/20 border-white/5 p-4 rounded-xl hover:bg-white/5 transition-colors border">
                                            <feature.icon className="w-6 h-6 text-gray-400 mb-3" />
                                            <h4 className="text-sm font-bold text-gray-200 tracking-wider mb-1">{feature.title}</h4>
                                            <p className="text-[10px] text-gray-500 leading-relaxed">{feature.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {isAuthenticated ? (
                                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                    <button
                                        onClick={logout}
                                        className="px-8 py-4 bg-red-500/20 hover:bg-red-500/40 border border-red-500/50 text-red-200 font-bold tracking-[0.2em] rounded-xl transition-all shadow-[0_0_15px_rgba(239,68,68,0.2)] transform hover:-translate-y-0.5 text-center text-sm"
                                    >
                                        DISCONNECT / SIGN OUT
                                    </button>
                                </div>
                            ) : (
                                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                    <Link
                                        href="/onboarding"
                                        className="px-8 py-4 bg-purple-500 hover:bg-purple-400 text-black font-bold tracking-[0.2em] rounded-xl shadow-[0_0_20px_rgba(176,38,255,0.4)] hover:shadow-[0_0_30px_rgba(176,38,255,0.6)] transition-all transform hover:-translate-y-0.5 text-center text-sm"
                                    >
                                        CREATE ACCOUNT
                                    </Link>
                                    <Link
                                        href="/auth"
                                        className="px-8 py-4 glass-panel border border-white/20 hover:border-white/40 hover:bg-white/10 text-white font-bold tracking-[0.2em] rounded-xl transition-all flex items-center justify-center gap-2 text-sm"
                                    >
                                        <LogIn className="w-4 h-4" /> SIGN IN
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </GlassCard>
            </motion.div>
        </div>
    );
}
