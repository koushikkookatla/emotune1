"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingBootSequence() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("INITIALIZING KERNEL...");
  const [isBooted, setIsBooted] = useState(false);

  useEffect(() => {
    // Simulated boot sequence
    const sequence = [
      { time: 300, text: "MOUNTING AUDIO DRIVERS......... [OK]", amt: 15 },
      { time: 700, text: "LOADING SYNTHWAVE AESTHETICS... [OK]", amt: 35 },
      { time: 1200, text: "CONNECTING TO EMOTUNE NEURAL... [OK]", amt: 60 },
      { time: 1500, text: "CALIBRATING GLOW LEVELS........ [OK]", amt: 85 },
      { time: 1900, text: "SYSTEM READY.", amt: 100 },
    ];

    sequence.forEach(({ time, text, amt }) => {
      setTimeout(() => {
        setStatusText(p => p + "\n" + text);
        setProgress(amt);
      }, time);
    });

    // Trigger transition out at 2.4s, redirect at 2.8s
    setTimeout(() => setIsBooted(true), 2400);
    setTimeout(() => router.push("/auth"), 2800);

  }, [router]);

  return (
    <div className="fixed inset-0 bg-[#050505] z-50 flex flex-col justify-center items-center text-white font-mono overflow-hidden">

      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{
        backgroundImage: "linear-gradient(rgba(0,240,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.1) 1px, transparent 1px)",
        backgroundSize: "40px 40px"
      }} />

      {/* Scanline overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] z-20" />

      <AnimatePresence>
        {!isBooted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-2xl px-6 relative z-10"
          >
            {/* Fake terminal output */}
            <div className="h-[200px] flex flex-col justify-end mb-8">
              <pre className="text-[#00f0ff] text-[10px] md:text-xs leading-relaxed whitespace-pre-wrap drop-shadow-[0_0_5px_rgba(0,240,255,0.5)]">
                {`
      ___  __  __  ___  _____  _   _  _  _  ___ 
     | __||  \\/  |/ _ \\|_   _|| | | || \\| || __|
     | _| | |\\/| | (_) | | |  | |_| || .  || _| 
     |___||_|  |_|\\___/  |_|   \\___/ |_|\\_||___|
     
     ===========================================
     EMOTUNE OS v1.0.0 // COPYRIGHT (C) 198X
     ===========================================
`}
              </pre>
              <div className="text-[10px] md:text-xs text-[rgba(255,255,255,0.7)] mt-4 h-[100px] overflow-hidden leading-relaxed whitespace-pre-wrap flex flex-col justify-end">
                {statusText}
                <span className="animate-pulse inline-block w-2.5 h-3.5 bg-white ml-1 align-bottom shadow-[0_0_5px_white]" />
              </div>
            </div>

            {/* Progress Bar Container */}
            <div className="w-full h-8 border-2 border-[rgba(0,240,255,0.4)] relative p-1 mt-6 shadow-[0_0_15px_rgba(0,240,255,0.2),inset_0_0_10px_rgba(0,240,255,0.1)]">
              <div
                className="h-full bg-[#00f0ff] transition-all duration-300 ease-out shadow-[0_0_10px_#00f0ff]"
                style={{ width: `${progress}%` }}
              />
              {/* Scanning line on progress */}
              <div className="absolute top-0 bottom-0 left-0 w-20 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-[aurora-shift_1s_infinite]" />
            </div>
            <div className="text-right mt-2 text-[#00f0ff] text-xs drop-shadow-[0_0_5px_rgba(0,240,255,0.5)] tracking-widest">
              {progress}%
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
