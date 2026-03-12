"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { useAuth } from "@/context/AuthContext";

export default function WelcomePage() {
    const router = useRouter();
    const { user } = useAuth();
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Auto-redirect timer
    useEffect(() => {
        const timer = setTimeout(() => {
            router.push("/dashboard");
        }, 3000);
        return () => clearTimeout(timer);
    }, [router]);

    // Animated aurora wave effect using canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animId: number;
        let t = 0;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        resize();
        window.addEventListener("resize", resize);

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "#0d0d0f";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw aurora waves
            const waves = [
                { color: "rgba(0,240,255,0.4)", freq: 0.8, amp: 160, speed: 0.6, yBase: 0.35 },
                { color: "rgba(176,38,255,0.35)", freq: 0.6, amp: 200, speed: 0.4, yBase: 0.55 },
                { color: "rgba(255,170,0,0.3)", freq: 1.0, amp: 120, speed: 0.8, yBase: 0.25 },
                { color: "rgba(0,200,100,0.3)", freq: 0.7, amp: 180, speed: 0.5, yBase: 0.65 },
                { color: "rgba(80,100,255,0.3)", freq: 0.5, amp: 220, speed: 0.35, yBase: 0.45 },
            ];

            waves.forEach(wave => {
                ctx.beginPath();
                ctx.moveTo(0, canvas.height);

                for (let x = 0; x <= canvas.width; x += 4) {
                    const progress = x / canvas.width;
                    const y = canvas.height * wave.yBase
                        + Math.sin(progress * Math.PI * 2 * wave.freq + t * wave.speed) * wave.amp
                        + Math.sin(progress * Math.PI * 4.5 + t * wave.speed * 1.3) * wave.amp * 0.4;
                    if (x === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }

                ctx.lineTo(canvas.width, canvas.height);
                ctx.lineTo(0, canvas.height);

                const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
                grad.addColorStop(0, "transparent");
                grad.addColorStop(0.3, wave.color);
                grad.addColorStop(0.7, wave.color);
                grad.addColorStop(1, "transparent");

                ctx.fillStyle = grad;
                ctx.fill();
            });

            t += 0.012;
            animId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0d0d0f]">
            {/* Aurora canvas background */}
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

            {/* Grid overlay */}
            <div className="absolute inset-0 pointer-events-none" style={{
                backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
                backgroundSize: "48px 48px"
            }} />

            {/* Logo top-left */}
            <div className="absolute top-5 left-6 flex items-center gap-2 z-10">
                <div className="w-7 h-7 rounded bg-[#00f0ff] flex items-center justify-center text-black font-black text-xs">E</div>
                <span className="text-sm font-bold tracking-widest text-white">EMOTUNE</span>
            </div>

            {/* Center content */}
            <div className="relative z-10 text-center">
                <h1 className="text-[80px] md:text-[100px] font-black tracking-tight leading-none mb-6 text-white drop-shadow-2xl">
                    Hello, {user?.username || "GUEST"}
                </h1>
                <button
                    onClick={() => router.push("/dashboard")}
                    className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl font-bold tracking-wider text-white text-base transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,240,255,0.4)]"
                    style={{
                        background: "rgba(255,255,255,0.07)",
                        border: "2px solid rgba(0,240,255,0.6)",
                        backdropFilter: "blur(16px)",
                        boxShadow: "0 0 20px rgba(0,240,255,0.2), inset 0 0 20px rgba(0,240,255,0.05)"
                    }}
                >
                    Enter Dashboard
                </button>
                <div className="mt-8 text-[11px] text-[rgba(255,255,255,0.4)] tracking-[0.25em] font-light">
                    Detected State: EQUANIMITY // Time: 22:30 // Emotune Welcome
                </div>
            </div>


        </div>
    );
}
