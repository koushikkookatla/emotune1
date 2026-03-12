"use client";

import { cn } from "@/lib/utils";
import { Home, Search, History, Info, User, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const navItems = [
    { name: "Home", href: "/dashboard", icon: Home },
    { name: "Search", href: "/search", icon: Search },
    { name: "History", href: "/history", icon: History },
    { name: "Profile", href: "/profile", icon: User },
    { name: "Settings", href: "/settings", icon: Settings },
    { name: "About", href: "/about", icon: Info },
];

const HIDE_PATHS = ["/welcome", "/auth", "/onboarding", "/"];

export function NavBar() {
    const pathname = usePathname();
    if (HIDE_PATHS.some((p) => pathname === p)) return null;

    return (
        <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 250, damping: 28, delay: 0.3 }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50"
        >
            {/* Outer glow ring */}
            <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                    boxShadow: "0 0 40px rgba(0,240,255,0.12), 0 0 80px rgba(176,38,255,0.08)",
                }}
            />

            <div
                className="relative flex items-center gap-1 px-5 py-2.5 rounded-full"
                style={{
                    background: "rgba(10,10,18,0.82)",
                    backdropFilter: "blur(40px) saturate(200%)",
                    WebkitBackdropFilter: "blur(40px) saturate(200%)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    boxShadow: "0 8px 40px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(0,0,0,0.3)",
                }}
            >
                {/* Subtle top shine */}
                <div
                    className="absolute top-0 left-6 right-6 h-px rounded-full pointer-events-none"
                    style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)" }}
                />

                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href + item.name}
                            href={item.href}
                            className="relative flex flex-col items-center justify-center w-[68px] py-1.5 gap-1 rounded-full transition-all duration-300 group"
                        >
                            {/* Active pill background */}
                            {isActive && (
                                <motion.div
                                    layoutId="nav-active"
                                    className="absolute inset-0 rounded-full"
                                    style={{
                                        background: "rgba(0,240,255,0.1)",
                                        border: "1px solid rgba(0,240,255,0.3)",
                                        boxShadow: "0 0 20px rgba(0,240,255,0.2), inset 0 0 12px rgba(0,240,255,0.06)"
                                    }}
                                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                />
                            )}

                            {/* Hover pill background */}
                            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                style={{ background: "rgba(255,255,255,0.04)" }}
                            />

                            <div className={cn(
                                "relative z-10 transition-all duration-300",
                                isActive
                                    ? "text-[#00f0ff] drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]"
                                    : "text-[rgba(255,255,255,0.4)] group-hover:text-[rgba(255,255,255,0.75)]"
                            )}>
                                <item.icon className="w-[20px] h-[20px]" strokeWidth={isActive ? 2.5 : 1.8} />
                            </div>
                            <span className={cn(
                                "relative z-10 text-[9px] font-medium tracking-wide transition-all duration-300 leading-none",
                                isActive
                                    ? "text-[#00f0ff] opacity-100"
                                    : "text-[rgba(255,255,255,0.35)] opacity-0 group-hover:opacity-60"
                            )}>
                                {item.name}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </motion.div>
    );
}
