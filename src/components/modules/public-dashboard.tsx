"use client";

import {
    TrendingUp,
    Map as MapIcon,
    AlertTriangle,
    BarChart3,
    ArrowUpRight,
    TrendingDown,
    Globe,
    Activity,
    Layers
} from "lucide-react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from "recharts";
import { GlassCard } from "@/components/ui/glass-card";
import { motion } from "framer-motion";
import { QRGenerator } from "@/components/qr-generator/generator-logic";

const data = [
    { name: "Sucre", volume: 4500, recaudacion: 12000 },
    { name: "Monagas", volume: 3200, recaudacion: 8500 },
    { name: "Anzoátegui", volume: 5100, recaudacion: 15000 },
    { name: "Bolívar", volume: 2800, recaudacion: 7200 },
];

export default function PublicDashboard() {
    return (
        <div className="space-y-10 pb-20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 text-[10px] font-black uppercase tracking-widest border border-cyan-400/20">Monitoreo Estatal</span>
                    </div>
                    <h2 className="text-4xl font-black italic tracking-tighter text-white uppercase">Control <span className="text-cyan-400">Macro</span> Nacional</h2>
                    <p className="text-muted-foreground mt-2 font-medium">Supervisión en tiempo real de la soberanía energética y distribución de GLP.</p>
                </div>
                <div className="flex gap-4">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black text-white/60 uppercase tracking-widest hover:text-white transition-all"
                    >
                        Exportar Inteligencia
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        className="px-6 py-3 bg-cyan-600 text-white rounded-xl text-[10px] font-black italic tracking-tighter uppercase shadow-2xl shadow-cyan-500/20"
                    >
                        REPORTES LEY ORGÁNICA
                    </motion.button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: "Volumen Total (TMP)", value: "15.6k", trend: "+12%", status: 'up', icon: TrendingUp, color: "text-emerald-400" },
                    { label: "Recaudación Soberana", value: "$42.7k", trend: "+5%", status: 'up', icon: BarChart3, color: "text-cyan-400" },
                    { label: "Eficiencia Logística", value: "94.2%", trend: "-2%", status: 'down', icon: Activity, color: "text-red-400" },
                    { label: "Nivel de Alerta", value: "NORMAL", trend: "08 activas", status: 'neutral', icon: AlertTriangle, color: "text-amber-400" },
                ].map((stat, i) => (
                    <GlassCard key={i} className="group overflow-hidden">
                        <div className="scanline opacity-10" />
                        <div className="flex justify-between items-start mb-4">
                            <stat.icon className={`${stat.color} group-hover:scale-110 transition-transform`} size={20} />
                            <div className={`text-[10px] font-black px-2 py-1 rounded-full ${stat.status === 'up' ? 'bg-emerald-500/10 text-emerald-400' :
                                stat.status === 'down' ? 'bg-red-500/10 text-red-400' : 'bg-white/5 text-white/40'
                                }`}>
                                {stat.trend}
                            </div>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">{stat.label}</p>
                            <h3 className="text-3xl font-black text-white italic tracking-tighter">{stat.value}</h3>
                        </div>
                        <div className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-transparent via-current to-transparent opacity-20 ${stat.color} w-full`} />
                    </GlassCard>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <GlassCard
                    variant="cyan"
                    title="Distribución Geográfica"
                    subtitle="Carga operativa por Estado Federativo"
                    icon={<MapIcon size={18} />}
                >
                    <div className="h-[350px] w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.8} />
                                        <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.1} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontWeight: 800 }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontWeight: 800 }}
                                />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                                    contentStyle={{
                                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                                        borderRadius: '16px',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        backdropFilter: 'blur(10px)',
                                        boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                                        color: '#fff'
                                    }}
                                    itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
                                />
                                <Bar dataKey="volume" fill="url(#colorBar)" radius={[8, 8, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>

                <GlassCard
                    variant="violet"
                    title="Recaudación Logística"
                    subtitle="Proyección mensual vs ingresos reales"
                    icon={<TrendingUp size={18} />}
                >
                    <div className="h-[350px] w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
                                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontWeight: 800 }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10, fontWeight: 800 }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                                        borderRadius: '16px',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        color: '#fff'
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="recaudacion"
                                    stroke="#8b5cf6"
                                    strokeWidth={4}
                                    fill="url(#colorArea)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </GlassCard>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <QRGenerator />
                </div>

                <div className="flex flex-col gap-8">
                    <GlassCard className="bg-gradient-to-br from-amber-500/10 to-transparent flex flex-col justify-center border-amber-500/20 group">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-amber-500/20 rounded-xl text-amber-500">
                                <Layers size={24} />
                            </div>
                            <div>
                                <h4 className="text-sm font-black text-white italic tracking-tighter uppercase">Capas de Datos</h4>
                                <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">Soberanía Alimentaria + Energética</p>
                            </div>
                        </div>
                    </GlassCard>

                    <GlassCard className="relative flex-1 flex flex-col justify-center overflow-hidden min-h-[140px]">
                        <div className="scanline opacity-10" />
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-400/20">
                                <Globe size={24} className="animate-pulse-slow" />
                            </div>
                            <div>
                                <h4 className="text-sm font-black italic text-white uppercase tracking-tighter leading-none mb-1">Sincronización Regional</h4>
                                <p className="text-[10px] text-white/40 font-medium uppercase tracking-wider">
                                    Protocolo NB-IoT Activo
                                </p>
                            </div>
                        </div>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
}
