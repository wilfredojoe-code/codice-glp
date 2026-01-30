"use client";

import {
    Truck,
    Container,
    FileText,
    CreditCard,
    Plus,
    Search,
    CheckCircle2,
    Clock,
    TrendingUp,
    Activity,
    ChevronRight,
    X,
    BarChart
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { FleetStatus } from "@/components/ui/fleet-status";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useAppContext } from "@/context/app-context";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function PrivateDashboard() {
    const { setRole } = useAppContext();
    const [selectedTruck, setSelectedTruck] = useState<any>(null);
    const [activeTab, setActiveTab] = useState("fleet");

    const fleet = [
        { id: "T-101", status: "on-route", driver: "Carlos Pérez", loadPercentage: 92, location: "Cumaná" },
        { id: "T-102", status: "loading", driver: "José Rivas", loadPercentage: 15, location: "Matasiete" },
        { id: "T-103", status: "idle", driver: "Admin", loadPercentage: 0, location: "Patio Central" },
    ] as any;

    const invoices = [
        { id: "INV-8821", client: "Hotel Venetur", amount: "$1,240", status: "Pendiente", date: "2026-01-28" },
        { id: "INV-8820", client: "Panadería Central", amount: "$450", status: "Pagado", date: "2026-01-27" },
        { id: "INV-8819", client: "Clínica del Este", amount: "$890", status: "Vencido", date: "2026-01-25" },
    ];

    return (
        <div className="space-y-10 pb-20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h2 className="text-4xl font-black tracking-tighter text-white uppercase italic">Control Operativo <span className="text-violet-400">Privado</span></h2>
                    <p className="text-muted-foreground mt-2 font-medium">Panel institucional de administración de activos y logística.</p>
                </div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-3 bg-violet-600 hover:bg-violet-700 text-white px-8 py-4 rounded-2xl font-black italic tracking-tighter transition-all shadow-2xl shadow-violet-500/20"
                >
                    <Plus size={20} />
                    NUEVA ORDEN IA
                </motion.button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Stats row */}
                <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: 'Inventario GLP', value: '12,450', unit: 'ton', icon: Container, color: 'cyan' },
                        { label: 'Proyección Ingresos', value: '$45.2k', unit: '+12%', icon: TrendingUp, color: 'emerald' },
                        { label: 'Folios en Tránsito', value: '14', unit: 'activas', icon: FileText, color: 'violet' },
                        { label: 'Disponibilidad Red', value: '99.9%', unit: 'uptime', icon: Activity, color: 'cyan' },
                    ].map((stat, i) => (
                        <GlassCard key={i} className="flex items-center gap-4 hover:bg-white/[0.05] transition-all cursor-pointer">
                            <div className={`p-4 rounded-2xl bg-white/5 border border-white/10 ${stat.color === 'cyan' ? 'text-cyan-400' : stat.color === 'violet' ? 'text-violet-400' : 'text-emerald-400'
                                }`}>
                                <stat.icon size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">{stat.label}</p>
                                <div className="flex items-baseline gap-2">
                                    <h4 className="text-2xl font-black text-white italic tracking-tighter">{stat.value}</h4>
                                    <span className="text-[10px] font-bold text-white/30 uppercase">{stat.unit}</span>
                                </div>
                            </div>
                        </GlassCard>
                    ))}
                </div>

                {/* Main Content Area */}
                <div className="lg:col-span-8 space-y-8">
                    <GlassCard
                        variant="violet"
                        title="Gestión de Flota"
                        subtitle="Centro de Control Logístico"
                        icon={<Truck size={18} />}
                    >
                        <div className="mb-6 flex flex-col sm:flex-row gap-4">
                            <div className="relative flex-1">
                                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                                <input
                                    type="text"
                                    placeholder="FILTRAR CONDUCTOR O PLACA..."
                                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-6 py-4 text-[10px] font-black text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all placeholder:text-white/10 uppercase tracking-widest"
                                />
                            </div>
                            <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
                                <button
                                    onClick={() => setActiveTab("fleet")}
                                    className={cn(
                                        "px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                                        activeTab === 'fleet' ? "bg-violet-600 text-white" : "text-white/40 hover:text-white"
                                    )}
                                >Lista</button>
                                <button
                                    onClick={() => setActiveTab("map")}
                                    className={cn(
                                        "px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                                        activeTab === 'map' ? "bg-violet-600 text-white" : "text-white/40 hover:text-white"
                                    )}
                                >Mapa</button>
                            </div>
                        </div>

                        {activeTab === "fleet" ? (
                            <FleetStatus trucks={fleet} />
                        ) : (
                            <div className="h-[300px] bg-white/5 rounded-2xl flex flex-col items-center justify-center border border-dashed border-white/10 text-white/20 space-y-4">
                                <Activity size={48} className="animate-pulse" />
                                <p className="text-[10px] font-black uppercase tracking-widest italic">Cargando Capa de Información Geográfica...</p>
                            </div>
                        )}
                    </GlassCard>
                </div>

                {/* Side Content Area */}
                <div className="lg:col-span-4 h-full">
                    <GlassCard title="Facturación" subtitle="Dashboard Comercial" icon={<CreditCard size={18} className="text-emerald-400" />}>
                        <div className="space-y-4">
                            {invoices.map((inv) => (
                                <motion.div
                                    key={inv.id}
                                    whileHover={{ x: 5 }}
                                    className="p-4 bg-white/[0.03] rounded-2xl border border-white/5 hover:border-violet-500/30 transition-all group cursor-pointer"
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <div>
                                            <p className="text-[10px] font-black text-violet-400 italic tracking-widest leading-none mb-1">{inv.id}</p>
                                            <p className="text-sm font-bold text-white group-hover:text-violet-400 transition-colors uppercase tracking-tight">{inv.client}</p>
                                        </div>
                                        <p className="text-lg font-black text-white italic tracking-tighter">{inv.amount}</p>
                                    </div>
                                    <div className="flex justify-between items-center text-[10px]">
                                        <p className="text-white/20 font-black uppercase tracking-widest">{inv.date}</p>
                                        <span className={cn(
                                            "px-2 py-0.5 rounded-full font-black uppercase tracking-widest text-[8px] border",
                                            inv.status === "Pagado" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                                inv.status === "Vencido" ? "bg-red-500/10 text-red-100 border-red-500/20" : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                        )}>
                                            {inv.status}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        <button className="w-full mt-8 py-4 bg-white/5 border border-white/10 text-white/30 hover:text-white hover:bg-white/10 hover:border-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2">
                            REPORTES FINANCIEROS <ChevronRight size={14} />
                        </button>

                        <button
                            onClick={() => setRole("qr-generator" as any)}
                            className="flex items-center gap-3 p-4 bg-cyan-900/20 hover:bg-cyan-900/40 rounded-2xl text-cyan-400 border border-cyan-500/30 mt-6 w-full transition-all group"
                        >
                            <div className="w-8 h-8 flex items-center justify-center border border-cyan-400/50 rounded-lg text-lg font-bold group-hover:scale-110 transition-transform">▣</div>
                            <div className="text-left">
                                <p className="text-[10px] font-black uppercase tracking-widest leading-none mb-1">Trazabilidad</p>
                                <p className="text-sm font-black italic tracking-tighter uppercase">Nueva Etiqueta QR</p>
                            </div>
                        </button>
                    </GlassCard>
                </div>
            </div>

            {/* Modal for Truck Details (Simulation) */}
            <AnimatePresence>
                {selectedTruck && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedTruck(null)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="relative w-full max-w-xl glass rounded-3xl border border-white/10 overflow-hidden"
                        >
                            <div className="p-8 space-y-6 relative z-10">
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-2xl bg-violet-500/20 flex items-center justify-center text-violet-400 border border-violet-400/20 shadow-xl shadow-violet-500/10">
                                            <Truck size={28} />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-black italic tracking-tighter text-white uppercase leading-none">Activo {selectedTruck.id}</h3>
                                            <p className="text-[10px] text-violet-400 font-black uppercase tracking-[0.2em] mt-2">Detalles del Despacho</p>
                                        </div>
                                    </div>
                                    <button onClick={() => setSelectedTruck(null)} className="p-2 bg-white/5 rounded-xl hover:text-white transition-colors">
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                                        <p className="text-[9px] font-black text-white/30 uppercase mb-1">Conductor</p>
                                        <p className="text-sm font-bold text-white uppercase">{selectedTruck.driver}</p>
                                    </div>
                                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                                        <p className="text-[9px] font-black text-white/30 uppercase mb-1">Estatus</p>
                                        <p className="text-sm font-bold text-cyan-400 uppercase">{selectedTruck.status}</p>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <p className="text-[9px] font-black text-white/30 uppercase">Carga de Activo</p>
                                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                        <div className="h-full bg-violet-500" style={{ width: `${selectedTruck.loadPercentage}%` }} />
                                    </div>
                                </div>

                                <button
                                    onClick={() => setSelectedTruck(null)}
                                    className="w-full py-4 bg-violet-600 text-white font-black italic tracking-tighter uppercase rounded-2xl shadow-xl shadow-violet-600/20"
                                >
                                    CERRAR EXPEDIENTE
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
