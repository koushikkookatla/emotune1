"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface GlassCardProps extends HTMLMotionProps<"div"> {
    children: ReactNode;
    className?: string;
    glow?: "cyan" | "purple" | "none";
}

export function GlassCard({ children, className, glow = "none", ...props }: GlassCardProps) {
    return (
        <motion.div
            className={cn(
                "glass-panel rounded-2xl relative overflow-hidden",
                glow === "cyan" && "neon-border-cyan",
                glow === "purple" && "neon-border-purple",
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    );
}
