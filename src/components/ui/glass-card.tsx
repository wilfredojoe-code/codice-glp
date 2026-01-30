"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
    children: ReactNode;
    className?: string;
    variant?: "cyan" | "violet" | "amber" | "default";
    title?: string;
    subtitle?: string;
    icon?: ReactNode;
}

export const GlassCard = ({
    children,
    className = "",
    variant = "default",
    title,
    subtitle,
    icon
}: GlassCardProps) => {
    const variantClass = variant !== "default" ? `glass-${variant}` : "";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className={`glass rounded-2xl p-6 relative overflow-hidden ${variantClass} ${className}`}
        >
            <div className="scanline opacity-20" />

            {(title || icon) && (
                <div className="flex items-center justify-between mb-6">
                    <div>
                        {title && <h3 className="text-lg font-bold tracking-tight text-white/90">{title}</h3>}
                        {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
                    </div>
                    {icon && (
                        <div className={`p-2 rounded-lg bg-white/5 border border-white/10 ${variant === 'cyan' ? 'text-cyan-400' : variant === 'violet' ? 'text-violet-400' : variant === 'amber' ? 'text-amber-400' : 'text-white/40'}`}>
                            {icon}
                        </div>
                    )}
                </div>
            )}

            <div className="relative z-10">
                {children}
            </div>

            {/* Decorative pulse element */}
            <div className={`absolute top-0 right-0 w-32 h-32 blur-[80px] -z-10 opacity-20 pointer-events-none
        ${variant === 'cyan' ? 'bg-cyan-500' : variant === 'violet' ? 'bg-violet-500' : variant === 'amber' ? 'bg-amber-500' : 'bg-slate-500'}`}
            />
        </motion.div>
    );
};
