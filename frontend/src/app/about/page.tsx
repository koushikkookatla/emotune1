"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { MapPin, Globe, Layout, Terminal, Code, Cpu, Database, Cloud, Mail, Github, Instagram, Linkedin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const teamMembers = [
    {
        id: "koushik",
        name: "K KOUSHIK",
        firstName: "K",
        lastName: "KOUSHIK",
        role: "LEAD ARCHITECT // CSE, JNTUH UCEW",
        rollNo: "22XW1A0529",
        year: "4TH YEAR",
        img: "/koushik.png",
        imgFallback: "https://ui-avatars.com/api/?name=Koushik+Kookatla&background=0a1628&color=00f0ff&size=200&bold=true",
        email: "koushik.kookatla2004@gmail.com",
        linkedin: "https://www.linkedin.com/in/koushik-kookatla-92a558286",
        github: "https://github.com/koushikkookatla",
        instagram: "koushik_k18",
        location: "Parlapally, Mogullapally, Jayashankar Bhupalapally, Telangana",
        bio: "The visionary behind Emotune's emotion-aware engine. Koushik engineered the platform by merging real-time facial analysis (ResEmoteNet) with dynamic music curation (XGBoost). Passionate about AI-driven experiences, he architected both the complex machine learning backend and the platform's signature retro-futurist interface.",
        skillLabels: "Python // React // FastAPI // ResEmoteNet // XGBoost",
        skills: [Cpu, Terminal, Code, Database, Cloud, Layout],
        accentColor: "#00f0ff",
        accentGlow: "rgba(0,240,255,0.3)",
    },
    {
        id: "swetha",
        name: "B SWETHA",
        firstName: "B",
        lastName: "SWETHA",
        role: "DEVELOPER // CSE",
        rollNo: "",
        year: "TEAM MEMBER",
        img: "https://ui-avatars.com/api/?name=B+Swetha&background=1a0d2e&color=b026ff&size=200&bold=true",
        imgFallback: "",
        email: "bswethareddy55@gmail.com",
        linkedin: "https://linkedin.com/in/swetha-b-15a77b36a",
        github: "https://github.com/bswethareddy55-beep",
        instagram: "_ammu_sr20",
        location: "Jangamreddypalli, Narva Mandal, Narayanapet District, Telangana",
        bio: "A dedicated developer contributing to the Emotune platform. With a keen eye for detail and a passion for building clean, reliable code, Swetha plays a key role in shaping the frontend experience and ensuring robust integration across components.",
        skillLabels: "React // UI/UX // Git // Problem Solving",
        skills: [Layout, Code, Globe, Terminal],
        accentColor: "#b026ff",
        accentGlow: "rgba(176,38,255,0.3)",
    },
    {
        id: "madhu",
        name: "E MADHU KUMAR",
        firstName: "E MADHU",
        lastName: "KUMAR",
        role: "DEVELOPER // CSE",
        rollNo: "",
        year: "TEAM MEMBER",
        img: "https://ui-avatars.com/api/?name=Madhu+Kumar&background=0d1f12&color=34d399&size=200&bold=true",
        imgFallback: "",
        email: "madhuenjamuri779@gmail.com",
        linkedin: "",
        github: "",
        instagram: "marvelous_madhu_1301",
        location: "India",
        bio: "Madhu brings energy and creativity to the team, working across both design and development to craft engaging user interactions for Emotune. With a focus on visual storytelling and smooth experience design, Madhu helps ensure the platform stands out aesthetically.",
        skillLabels: "JavaScript // CSS // Design // React",
        skills: [Layout, Code, Globe, Database],
        accentColor: "#34d399",
        accentGlow: "rgba(52,211,153,0.3)",
    },
    {
        id: "abubakar",
        name: "MOHAMMAD ABUBAKAR",
        firstName: "MOHAMMAD",
        lastName: "ABUBAKAR",
        role: "DEVELOPER // CSE",
        rollNo: "",
        year: "TEAM MEMBER",
        img: "https://ui-avatars.com/api/?name=Mohammad+Abubakar&background=1f1208&color=f59e0b&size=200&bold=true",
        imgFallback: "",
        email: "ab791884@gmail.com",
        linkedin: "https://www.linkedin.com/in/md-abubakar-7b25413ab",
        github: "",
        instagram: "abubakar_mohammad08",
        location: "India",
        bio: "Mohammad Abubakar contributes thoughtful engineering and collaborative spirit to the Emotune team. With an eye for functionality and reliability, he works to bridge ideas and implementation, helping deliver a seamless and polished experience across the platform.",
        skillLabels: "Python // API // Testing // Integration",
        skills: [Database, Cloud, Terminal, Cpu],
        accentColor: "#f59e0b",
        accentGlow: "rgba(245,158,11,0.3)",
    },
];

function SocialBtn({ href, icon: Icon, label }: { href?: string; icon: React.ElementType; label: string }) {
    if (!href) return null;
    return (
        <a href={href} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono tracking-widest text-[rgba(255,255,255,0.6)] hover:text-white transition-all hover:scale-105"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <Icon className="w-3.5 h-3.5" />{label}
        </a>
    );
}

export default function AboutPage() {
    const [selected, setSelected] = useState(teamMembers[0]);

    return (
        <div className="min-h-screen pt-12 pb-32 p-6 md:px-12 relative flex items-center justify-center overflow-hidden" style={{ background: "#0d0d0f" }}>
            {/* BG */}
            <div className="absolute inset-0 pointer-events-none opacity-30" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
            <div className="absolute left-[-10%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] blur-[150px] rounded-full pointer-events-none" style={{ background: `${selected.accentColor}15`, transition: "background 0.8s" }} />
            <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-6xl w-full flex flex-col md:flex-row gap-10 items-center justify-center z-10 relative">

                {/* Left grid — members 0,1 */}
                <div className="flex flex-col justify-between gap-14 md:w-1/5 shrink-0">
                    {teamMembers.slice(0, 2).map(m => {
                        const isSel = selected.id === m.id;
                        return (
                            <motion.div key={m.id} className="text-center group cursor-pointer"
                                onClick={() => setSelected(m)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <div className="w-32 h-32 mx-auto rounded-[22px] overflow-hidden p-2.5 transition-all duration-300 relative"
                                    style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))", border: isSel ? `2px solid ${m.accentColor}80` : "2px solid rgba(255,255,255,0.1)", boxShadow: isSel ? `0 0 25px ${m.accentGlow}` : "0 10px 30px rgba(0,0,0,0.5)" }}>
                                    <div className="w-full h-full rounded-[14px] overflow-hidden bg-[#111]">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={m.img} alt={m.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                            onError={(e) => { if (m.imgFallback) (e.target as HTMLImageElement).src = m.imgFallback; }} />
                                    </div>
                                </div>
                                <h3 className="mt-4 font-bold tracking-[0.15em] text-xs uppercase transition-colors" style={{ color: isSel ? m.accentColor : "rgba(255,255,255,0.7)", textShadow: isSel ? `0 0 10px ${m.accentColor}80` : "none" }}>{m.name}</h3>
                                <p className="text-[8px] text-[rgba(255,255,255,0.35)] tracking-[0.15em] uppercase mt-1 font-mono line-clamp-2">{m.role}</p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Center card */}
                <div className="flex-1 w-full max-w-3xl">
                    <AnimatePresence mode="wait">
                        <motion.div key={selected.id}
                            initial={{ opacity: 0, scale: 0.97, filter: "blur(6px)" }}
                            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                            exit={{ opacity: 0, scale: 0.97, filter: "blur(6px)" }}
                            transition={{ duration: 0.3, ease: "easeOut" }}>
                            <GlassCard className="p-8 lg:p-12 flex flex-col gap-6 rounded-[30px] overflow-hidden" glow="none"
                                style={{ background: "rgba(12,14,22,0.85)", border: "1px solid rgba(255,255,255,0.07)" }}>

                                {/* Header meta */}
                                <div className="text-[9px] text-[rgba(255,255,255,0.4)] tracking-[0.3em] uppercase font-mono">
                                    ABOUT THE TEAM <span className="text-[rgba(255,255,255,0.2)] mx-2">//</span> PORTFOLIO PROFILES
                                </div>

                                {/* Name + dept */}
                                <div className="flex flex-col md:flex-row justify-between items-start gap-4 border-b border-white/5 pb-6">
                                    <div>
                                        <h1 className="text-4xl md:text-5xl font-black tracking-widest leading-none text-white mb-0.5">{selected.firstName}</h1>
                                        <h1 className="text-4xl md:text-5xl font-black tracking-widest leading-none" style={{ color: selected.accentColor, textShadow: `0 0 20px ${selected.accentColor}60` }}>{selected.lastName}</h1>
                                        {selected.rollNo && (
                                            <div className="mt-2 text-[9px] font-mono tracking-widest text-[rgba(255,255,255,0.35)]">ROLL NO: {selected.rollNo}</div>
                                        )}
                                    </div>
                                    <div className="text-left md:text-right shrink-0">
                                        <div className="text-[9px] text-[rgba(255,255,255,0.5)] tracking-[0.25em] uppercase font-mono">CSE // JNTUH UCEW</div>
                                        <div className="text-[9px] text-[rgba(255,255,255,0.5)] tracking-[0.25em] uppercase font-mono mt-1">{selected.year}</div>
                                        <div className="mt-3 text-[9px] font-mono tracking-widest text-[rgba(255,255,255,0.3)] max-w-[180px] md:ml-auto leading-relaxed">{selected.role}</div>
                                    </div>
                                </div>

                                {/* Socials */}
                                <div>
                                    <div className="text-[9px] text-[rgba(255,255,255,0.4)] tracking-[0.25em] uppercase font-mono mb-3">CONNECT & EXPLORE // SOCIALS & REPOS</div>
                                    <div className="flex flex-wrap gap-2">
                                        <SocialBtn href={`mailto:${selected.email}`} icon={Mail} label={selected.email} />
                                        {selected.linkedin && <SocialBtn href={selected.linkedin} icon={Linkedin} label="LinkedIn" />}
                                        {selected.github && <SocialBtn href={selected.github} icon={Github} label="GitHub" />}
                                        {selected.instagram && (
                                            <SocialBtn href={`https://instagram.com/${selected.instagram.replace(/^@/, '')}`} icon={Instagram} label={`@${selected.instagram.replace(/^@/, '')}`} />
                                        )}
                                    </div>
                                </div>

                                {/* Bio */}
                                <div className="border-t border-white/5 pt-5">
                                    <div className="text-xs font-bold tracking-[0.2em] uppercase text-white mb-3">BIO</div>
                                    <p className="text-xs text-[rgba(255,255,255,0.6)] tracking-wide leading-relaxed font-mono">{selected.bio}</p>
                                </div>

                                {/* Skills + Location */}
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-t border-white/5 pt-5">
                                    <div>
                                        <div className="text-[9px] font-bold tracking-[0.2em] uppercase text-white mb-3">SKILLS // TOOLS</div>
                                        <div className="flex flex-wrap items-center gap-3 mb-2">
                                            {selected.skills.map((Icon, i) => (
                                                <div key={i} className="text-[rgba(255,255,255,0.35)] hover:text-white transition-colors" style={{ color: i === 0 ? selected.accentColor : undefined }}>
                                                    <Icon className="w-4 h-4" />
                                                </div>
                                            ))}
                                        </div>
                                        <div className="text-[9px] font-mono text-[rgba(255,255,255,0.35)] tracking-[0.1em]">{selected.skillLabels}</div>
                                    </div>
                                    <div className="md:text-right">
                                        <div className="text-[9px] font-bold tracking-[0.2em] uppercase text-white mb-2">LOCATION</div>
                                        <div className="flex items-start gap-2 justify-start md:justify-end text-[9px] text-[rgba(255,255,255,0.6)] font-mono leading-relaxed" style={{ maxWidth: "200px" }}>
                                            <MapPin className="w-3 h-3 mt-0.5 shrink-0 text-[rgba(255,255,255,0.4)]" />
                                            {selected.location}
                                        </div>
                                    </div>
                                </div>

                            </GlassCard>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Right grid — members 2,3 */}
                <div className="flex flex-col justify-between gap-14 md:w-1/5 shrink-0">
                    {teamMembers.slice(2, 4).map(m => {
                        const isSel = selected.id === m.id;
                        return (
                            <motion.div key={m.id} className="text-center group cursor-pointer"
                                onClick={() => setSelected(m)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <div className="w-32 h-32 mx-auto rounded-[22px] overflow-hidden p-2.5 transition-all duration-300 relative"
                                    style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))", border: isSel ? `2px solid ${m.accentColor}80` : "2px solid rgba(255,255,255,0.1)", boxShadow: isSel ? `0 0 25px ${m.accentGlow}` : "0 10px 30px rgba(0,0,0,0.5)" }}>
                                    <div className="w-full h-full rounded-[14px] overflow-hidden bg-[#111]">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={m.img} alt={m.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                            onError={(e) => { if (m.imgFallback) (e.target as HTMLImageElement).src = m.imgFallback; }} />
                                    </div>
                                </div>
                                <h3 className="mt-4 font-bold tracking-[0.15em] text-xs uppercase transition-colors" style={{ color: isSel ? m.accentColor : "rgba(255,255,255,0.7)", textShadow: isSel ? `0 0 10px ${m.accentColor}80` : "none" }}>{m.name}</h3>
                                <p className="text-[8px] text-[rgba(255,255,255,0.35)] tracking-[0.15em] uppercase mt-1 font-mono line-clamp-2">{m.role}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
