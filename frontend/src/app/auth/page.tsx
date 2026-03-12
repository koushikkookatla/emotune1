"use client";

import { EyeOff, Eye, AlertTriangle, Loader2, CheckCircle, Mail, Lock, User } from "lucide-react";
import { useState, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

/* ---- Mouse-tracked Cassette Tape ---- */
const CassetteTape = ({ mouseX, mouseY }: { mouseX: number; mouseY: number }) => {
    const rotateX = (mouseY - 0.5) * -20;
    const rotateY = (mouseX - 0.5) * 20;
    const translateX = (mouseX - 0.5) * 30;
    const translateY = (mouseY - 0.5) * 20;

    return (
        <motion.div
            animate={{ rotateX, rotateY, x: translateX, y: translateY }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
            className="relative w-[480px] h-[300px] rounded-[24px] border border-white/20 bg-gradient-to-br from-[#ffffff15] to-transparent backdrop-blur-xl shadow-[0_0_80px_rgba(0,240,255,0.1),inset_0_0_40px_rgba(176,38,255,0.2)] flex flex-col p-6 z-10"
            style={{ transformStyle: 'preserve-3d' }}
        >
            <div className="absolute -top-12 -left-12 w-56 h-56 bg-[#00f0ff]/30 blur-[60px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-12 -right-12 w-56 h-56 bg-[#b026ff]/30 blur-[60px] rounded-full pointer-events-none" />

            <div className="relative w-full h-full border-[3px] border-white/10 rounded-xl p-4 flex flex-col justify-between z-10 bg-[#00000040]">
                <div className="absolute top-2 left-2 w-4 h-4 rounded-full border-2 border-[#555] bg-[#222] flex items-center justify-center"><div className="w-2 h-px bg-[#777] rotate-45" /></div>
                <div className="absolute top-2 right-2 w-4 h-4 rounded-full border-2 border-[#555] bg-[#222] flex items-center justify-center"><div className="w-2 h-px bg-[#777] rotate-45" /></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 rounded-full border-2 border-[#555] bg-[#222] flex items-center justify-center"><div className="w-2 h-px bg-[#777] -rotate-45" /></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 rounded-full border-2 border-[#555] bg-[#222] flex items-center justify-center"><div className="w-2 h-px bg-[#777] -rotate-45" /></div>

                <div className="flex justify-between items-start w-full px-6 pt-2">
                    <div className="bg-white/15 px-3 py-1 rounded-md text-xs font-bold text-white tracking-widest backdrop-blur-md border border-white/30">A</div>
                    <div className="bg-[#111] px-8 py-2 border-b-[3px] border-[#00f0ff] text-lg tracking-[0.2em] text-white font-black shadow-[0_5px_20px_rgba(0,240,255,0.4)]">EMOTUNE MIX TAPE</div>
                </div>

                <div className="relative w-full max-w-[340px] h-[110px] mx-auto bg-[#050505] rounded-[40px] border-2 border-white/10 flex items-center justify-between px-6 shadow-[inset_0_10px_20px_rgba(0,0,0,0.8)] mt-4">
                    <div className="w-[85px] h-[85px] rounded-full border-[5px] border-[#333] bg-[#111] flex items-center justify-center animate-[spin_4s_linear_infinite]">
                        <div className="w-8 h-8 rounded-full border-2 border-[#555] flex items-center justify-center bg-black"><div className="w-5 h-5 flex justify-between"><div className="w-1.5 h-full bg-[#888] rounded-sm" /><div className="w-1.5 h-full bg-[#888] rounded-sm" /><div className="w-1.5 h-full bg-[#888] rounded-sm" /></div></div>
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-16 bg-gradient-to-b from-[#111] to-[#222] border border-[#444] flex items-center justify-center rounded overflow-hidden flex-col">
                        <div className="w-full h-1/2 bg-[#222] flex items-center px-2 relative border-b border-[#555]"><div className="h-full bg-[#00f0ff]/40 w-full absolute left-0" style={{ right: '30%' }} /></div>
                        <div className="w-full h-1/2 bg-[#111] flex items-center justify-center px-2"><div className="text-[6px] text-[#555] font-mono w-full flex justify-between px-4"><span>|</span><span>|</span><span>|</span><span>|</span><span>|</span><span>|</span><span>|</span><span>|</span></div></div>
                    </div>
                    <div className="w-[85px] h-[85px] rounded-full border-[5px] border-[#333] bg-[#111] flex items-center justify-center animate-[spin_4s_linear_infinite]" style={{ animationDirection: 'reverse' }}>
                        <div className="w-8 h-8 rounded-full border-2 border-[#555] flex items-center justify-center bg-black"><div className="w-5 h-5 flex justify-between"><div className="w-1.5 h-full bg-[#888] rounded-sm" /><div className="w-1.5 h-full bg-[#888] rounded-sm" /><div className="w-1.5 h-full bg-[#888] rounded-sm" /></div></div>
                    </div>
                </div>

                <div className="flex justify-between items-end px-6 mt-6">
                    <div className="text-2xl font-bold text-[#ffaa00] tracking-widest leading-none">SIDE<br /><span className="text-3xl">A</span></div>
                    <div className="text-sm font-bold tracking-[0.3em] text-white">EMOTUNE</div>
                </div>

                <div className="absolute -bottom-[2px] left-1/2 -translate-x-1/2 w-[280px] h-8 bg-[#151515] border-x-2 border-t-2 border-[#444] rounded-t-xl z-0 flex justify-between px-6 items-center">
                    <div className="w-5 h-5 rounded-full bg-black shadow-inner border border-[#333]" />
                    <div className="w-8 h-2 rounded-full bg-black shadow-inner border border-[#333]" />
                    <div className="w-5 h-5 rounded-full bg-black shadow-inner border border-[#333]" />
                </div>
            </div>

            <div className="absolute -inset-[2px] border-l-[3px] border-b-[3px] border-[#00f0ff]/80 rounded-[26px] pointer-events-none z-20 mix-blend-screen" />
            <div className="absolute -inset-[2px] border-r-[3px] border-t-[3px] border-[#b026ff]/80 rounded-[26px] pointer-events-none z-20 mix-blend-screen" />
        </motion.div>
    );
};

/* ---- Particle Background ---- */
const ParticleBackground = ({ mouseX, mouseY }: { mouseX: number; mouseY: number }) => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#070b14]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,200,255,0.05)_0%,transparent_70%)]" />
        <div className="absolute bottom-[-10%] w-[150%] left-[-25%] h-[50vh] border-t border-[#00f0ff]/20 opacity-40"
            style={{
                backgroundImage: 'linear-gradient(to right, rgba(0,240,255,0.15) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
                transform: 'perspective(600px) rotateX(75deg)',
            }}
        />
        <div className="absolute w-[300px] h-[300px] rounded-full pointer-events-none"
            style={{
                left: `${mouseX * 100}%`, top: `${mouseY * 100}%`,
                transform: 'translate(-50%,-50%)',
                background: 'radial-gradient(circle, rgba(0,240,255,0.08) 0%, transparent 70%)',
                transition: 'left 0.3s, top 0.3s'
            }}
        />
        {Array.from({ length: 40 }).map((_, i) => {
            const colors = ['bg-[#00f0ff]', 'bg-[#b026ff]', 'bg-[#ffaa00]', 'bg-[#00ffaa]'];
            const size = (i % 6) + 3;
            return (
                <motion.div key={i}
                    animate={{ y: [0, -30, 0], x: [0, (i % 2 === 0 ? 15 : -15), 0], opacity: [0, 1, 0] }}
                    transition={{ duration: (i % 5) + 3, delay: (i * 0.12) % 5, repeat: Infinity, ease: "easeInOut" }}
                    className={`absolute rounded-full ${colors[i % 4]}`}
                    style={{ width: size, height: size, top: `${(i * 2.5) % 100}%`, left: `${(i * 2.47 + 7) % 100}%` }}
                />
            );
        })}
    </div>
);

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);
    const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
    const leftPanelRef = useRef<HTMLDivElement>(null);

    const { login } = useAuth();
    const router = useRouter();

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = leftPanelRef.current?.getBoundingClientRect();
        if (!rect) return;
        setMousePos({ x: (e.clientX - rect.left) / rect.width, y: (e.clientY - rect.top) / rect.height });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSuccessMsg(null);
        setIsLoading(true);

        try {
            if (!isLogin) {
                // REGISTER — backend needs email + password
                const response = await fetch("http://127.0.0.1:8000/api/v1/auth/register", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, password }),
                });
                const data = await response.json();
                if (!response.ok) throw new Error(data.detail || "Registration failed");

                // Success → switch to login tab
                setSuccessMsg("Account created! Please sign in with your email.");
                setIsLogin(true);
                setPassword("");
                setIsLoading(false);
                return;
            }

            // LOGIN — backend needs email + password
            const response = await fetch("http://127.0.0.1:8000/api/v1/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.detail || "Login failed");

            if (data.session?.access_token) {
                login(data.session.access_token, {
                    id: data.session.user?.id || "unknown",
                    username: username || email.split("@")[0],
                    email: email,
                });
                router.push("/onboarding");
            } else {
                throw new Error("Invalid response from server");
            }

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (err: any) {
            setError(err.message || "An error occurred");
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex w-full font-sans text-white bg-[#151515] overflow-hidden">

            {/* Left Panel */}
            <div
                ref={leftPanelRef}
                className="hidden lg:flex flex-col relative w-1/2 overflow-hidden p-14 h-screen border-r border-[#222]"
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setMousePos({ x: 0.5, y: 0.5 })}
            >
                <ParticleBackground mouseX={mousePos.x} mouseY={mousePos.y} />
                <div className="relative z-10 w-full flex flex-col pt-8 pl-12">
                    <h1 className="text-5xl font-black tracking-widest mb-2 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">EMOTUNE</h1>
                    <p className="text-xl tracking-widest text-[#cccccc] font-light">SIGN IN / UP</p>
                </div>
                <div className="flex-1 flex items-center justify-center relative z-10 w-full h-full pb-20" style={{ perspective: '1000px' }}>
                    <CassetteTape mouseX={mousePos.x} mouseY={mousePos.y} />
                </div>
            </div>

            {/* Right Panel */}
            <div className="w-full lg:w-1/2 flex flex-col items-center justify-center relative h-screen overflow-y-auto">
                <div className="lg:hidden w-full text-center mt-12 mb-8 absolute top-0">
                    <h1 className="text-4xl font-black tracking-widest text-white">EMOTUNE</h1>
                </div>

                <div className="w-full max-w-[420px] px-6 py-12 flex flex-col mt-16 lg:mt-0 z-10">
                    <div className="text-center mb-10 hidden lg:block">
                        <h2 className="text-[40px] font-black tracking-widest mb-3 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">EMOTUNE</h2>
                        <p className="text-[#a0a0a0] tracking-wider text-base">Dive into the soundscape</p>
                    </div>

                    {/* Tab switcher */}
                    <div className="flex rounded-xl overflow-hidden border border-[#333] mb-8">
                        <button onClick={() => { setIsLogin(true); setError(null); setSuccessMsg(null); }}
                            className={`flex-1 py-3 text-sm font-bold tracking-widest transition-all ${isLogin ? 'bg-[#00f0ff] text-black' : 'bg-transparent text-[#888] hover:text-white'}`}>
                            SIGN IN
                        </button>
                        <button onClick={() => { setIsLogin(false); setError(null); setSuccessMsg(null); }}
                            className={`flex-1 py-3 text-sm font-bold tracking-widest transition-all ${!isLogin ? 'bg-[#00f0ff] text-black' : 'bg-transparent text-[#888] hover:text-white'}`}>
                            CREATE ACCOUNT
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <div className="flex items-center gap-3 p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-sm tracking-wider">
                                <AlertTriangle className="w-5 h-5 flex-shrink-0" /><p>{error}</p>
                            </div>
                        )}
                        {successMsg && (
                            <div className="flex items-center gap-3 p-4 rounded-xl border border-green-500/30 bg-green-500/10 text-green-400 text-sm tracking-wider">
                                <CheckCircle className="w-5 h-5 flex-shrink-0" /><p>{successMsg}</p>
                            </div>
                        )}

                        {/* Username (only for sign up — display name) */}
                        {!isLogin && (
                            <div className="space-y-2">
                                <label className="text-[13px] text-[#a0a0a0] tracking-widest font-mono">Display Name</label>
                                <div className={`relative flex items-center rounded-[14px] border bg-[#222] overflow-hidden transition-all duration-300 ${username ? 'border-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.2)] bg-[#1a2228]' : 'border-[#444] hover:border-[#666]'}`}>
                                    <div className={`pl-5 pr-2 ${username ? 'text-[#00f0ff]' : 'text-[#666]'}`}><User className="w-5 h-5" /></div>
                                    <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}
                                        className="w-full bg-transparent py-[16px] pr-4 pl-2 text-white placeholder-[#555] focus:outline-none text-base"
                                        placeholder="Your display name" />
                                </div>
                            </div>
                        )}

                        {/* Email */}
                        <div className="space-y-2">
                            <label className="text-[13px] text-[#a0a0a0] tracking-widest font-mono">Email</label>
                            <div className={`relative flex items-center rounded-[14px] border bg-[#222] overflow-hidden transition-all duration-300 ${email ? 'border-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.2)] bg-[#1a2228]' : 'border-[#444] hover:border-[#666]'}`}>
                                <div className={`pl-5 pr-2 ${email ? 'text-[#00f0ff]' : 'text-[#666]'}`}><Mail className="w-5 h-5" /></div>
                                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-transparent py-[16px] pr-4 pl-2 text-white placeholder-[#555] focus:outline-none text-base"
                                    placeholder="you@example.com" />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <label className="text-[13px] text-[#a0a0a0] tracking-widest font-mono">Password</label>
                            <div className={`relative flex items-center rounded-[14px] border bg-[#222] overflow-hidden transition-all duration-300 ${password ? 'border-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.2)] bg-[#1a2228]' : 'border-[#444] hover:border-[#666]'}`}>
                                <div className={`pl-5 pr-2 ${password ? 'text-[#00f0ff]' : 'text-[#666]'}`}><Lock className="w-5 h-5" /></div>
                                <input type={showPassword ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-transparent py-[16px] pr-14 pl-2 text-white placeholder-[#555] focus:outline-none text-2xl tracking-[0.2em]"
                                    placeholder="••••••••" />
                                <div className="absolute right-5 text-[#888] hover:text-[#bbb] cursor-pointer" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                                </div>
                            </div>
                            {isLogin && (
                                <div className="flex justify-end pt-1">
                                    <button type="button" className="text-[13px] text-[#888] hover:text-[#ddd] tracking-wide font-mono transition-colors">Forgot Password?</button>
                                </div>
                            )}
                        </div>

                        <div className="pt-2">
                            <button type="submit" disabled={isLoading}
                                className="w-full py-5 rounded-[12px] bg-[#00f0ff] hover:bg-[#4dffff] text-black font-extrabold tracking-widest text-[17px] transition-all duration-300 shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:shadow-[0_0_40px_rgba(0,240,255,0.6)] flex justify-center items-center disabled:opacity-60">
                                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : (isLogin ? "SIGN IN // GO" : "CREATE ACCOUNT // GO")}
                            </button>
                        </div>
                    </form>

                    <div className="mt-10 text-center">
                        <button onClick={() => router.push("/onboarding")}
                            className="text-[rgba(255,255,255,0.4)] hover:text-white transition-colors cursor-pointer tracking-widest uppercase font-mono text-sm [text-shadow:0_0_10px_rgba(255,255,255,0.2)]">
                            [Continue as Guest]
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
