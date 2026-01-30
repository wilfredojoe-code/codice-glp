"use client";

import { motion } from "framer-motion";
import { Truck, MapPin, CheckCircle2, AlertCircle } from "lucide-react";

interface TruckInfo {
    id: string;
    driver: string;
    status: "on-route" | "idle" | "loading";
    location: string;
    loadPercentage: number;
}

export const FleetStatus = ({ trucks }: { trucks: TruckInfo[] }) => {
    return (
        <div className="space-y-4">
            {trucks.map((truck) => (
                <motion.div
                    key={truck.id}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/[0.08] transition-colors group"
                >
                    <div className={`p-3 rounded-xl ${truck.status === 'on-route' ? 'bg-cyan-500/20 text-cyan-400' :
                            truck.status === 'idle' ? 'bg-slate-500/20 text-slate-400' : 'bg-violet-500/20 text-violet-400'
                        }`}>
                        <Truck size={20} />
                    </div>

                    <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-bold text-white truncate">{truck.driver}</p>
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${truck.status === 'on-route' ? 'text-cyan-400 border border-cyan-400/30' :
                                    truck.status === 'idle' ? 'text-slate-400 border border-slate-400/30' : 'text-violet-400 border border-violet-400/30'
                                }`}>
                                {truck.status}
                            </span>
                        </div>

                        <div className="flex items-center gap-4 mt-2">
                            <div className="flex items-center gap-1 text-xs text-muted-foreground whitespace-nowrap">
                                <MapPin size={12} />
                                <span className="truncate max-w-[100px]">{truck.location}</span>
                            </div>

                            <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-cyan-500 rounded-full"
                                    style={{ width: `${truck.loadPercentage}%` }}
                                />
                            </div>
                            <span className="text-[10px] text-white/40 font-mono">{truck.loadPercentage}%</span>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};
