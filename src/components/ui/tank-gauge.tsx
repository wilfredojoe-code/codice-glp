"use client";

import { motion } from "framer-motion";

interface TankGaugeProps {
    level: number; // 0 to 100
    label: string;
    predictionDays?: number;
}

export const TankGauge = ({ level, label, predictionDays }: TankGaugeProps) => {
    const isLow = level < 20;

    return (
        <div className="flex flex-col items-center">
            <div className="relative w-40 h-64 bg-slate-900/50 rounded-t-3xl rounded-b-xl border-2 border-white/10 overflow-hidden group">
                <div className="scanline opacity-10" />

                {/* Liquid background pulse */}
                <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${level}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className={`absolute bottom-0 left-0 right-0 ${isLow ? 'bg-amber-500/30' : 'bg-cyan-500/30'} backdrop-blur-sm`}
                />

                {/* Liquid main body */}
                <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${level}%` }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className={`absolute bottom-0 left-0 right-0 ${isLow ? 'bg-gradient-to-t from-amber-600 to-amber-400' : 'bg-gradient-to-t from-cyan-600 to-cyan-400'} border-t-2 border-white/30`}
                >
                    {/* Animated wave effect */}
                    <div className="absolute top-0 left-0 right-0 h-4 bg-white/20 -translate-y-full opacity-50 blur-md animate-pulse" />
                </motion.div>

                {/* Center Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                    <span className="text-4xl font-black text-white drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]">{level}%</span>
                    <span className="text-[10px] uppercase tracking-widest text-white/60 font-medium">Capacidad</span>
                </div>

                {/* Scale indicators */}
                <div className="absolute inset-y-4 right-2 flex flex-col justify-between text-[8px] text-white/20 font-mono">
                    <span>100</span>
                    <span>75</span>
                    <span>50</span>
                    <span>25</span>
                    <span>0</span>
                </div>
            </div>

            <div className="mt-4 text-center">
                <p className="text-sm font-semibold text-white/80">{label}</p>
                {predictionDays !== undefined && (
                    <div className="mt-1 flex items-center justify-center gap-1.5 py-1 px-3 bg-white/5 rounded-full border border-white/5">
                        <div className={`w-1.5 h-1.5 rounded-full ${predictionDays < 5 ? 'bg-amber-500' : 'bg-emerald-500'} animate-pulse`} />
                        <p className="text-[10px] text-white/50 uppercase tracking-tight">
                            Agotamiento en <span className="text-white font-bold">{predictionDays} días</span>
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};
