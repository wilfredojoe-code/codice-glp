"use client";

import {
    Zap,
    ShoppingCart,
    History,
    CreditCard,
    Gift,
    AlertCircle,
    CheckCircle2,
    Clock,
    ChevronRight,
    X,
    Truck,
    Cpu
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { TankGauge } from "@/components/ui/tank-gauge";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function ConsumerDashboard() {
    const [activeModal, setActiveModal] = useState<string | null>(null);

    const quickActions = [
        { id: "refill", label: "Solicitar Recarga", icon: ShoppingCart, color: "bg-cyan-500" },
        { id: "promos", label: "Promociones", icon: Gift, color: "bg-violet-500" },
        { id: "payments", label: "Métodos de Pago", icon: CreditCard, color: "bg-emerald-500" },
        { id: "history", label: "Historial", icon: History, color: "bg-white/10" },
    ];

    return (
        <div className="max-w-6xl mx-auto space-y-10 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h2 className="text-4xl font-black tracking-tighter text-white uppercase italic">Bienvenido, <span className="text-cyan-400">Wilmer</span></h2>
                    <p className="text-muted-foreground mt-2 font-medium">Su conexión IoT está estabilizada. 1 punto de suministro activo.</p>
                </div>
                <div className="flex gap-4">
                    <div className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-3">
                        <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Saldo ATON Puntos</span>
                        <span className="text-xl font-black text-cyan-400">1,240</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Telemetry Section */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    <GlassCard
                        variant="cyan"
                        title="Telemetría en Vivo"
                        subtitle="Sensor IoT Serial: #XJ-900"
                        icon={<Zap size={18} />}
                    >
                        <div className="py-8">
                            <TankGauge level={78} label="Tanque Principal" predictionDays={12} />
                        </div>
                    </GlassCard>

                    <GlassCard className="bg-gradient-to-br from-violet-500/10 to-transparent border-violet-500/20">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-violet-500/20 rounded-xl text-violet-400">
                                <AlertCircle size={20} />
                            </div>
                            <div>
                                <h4 className="text-sm font-black text-white uppercase italic tracking-tighter">Asistente IA Sugiere</h4>
                                <p className="text-xs text-white/60 mt-2 leading-relaxed">
                                    Basado en su historial, su reserva se agotará en periodo de alta demanda. <span className="text-cyan-400 font-bold cursor-pointer">Programar recarga automática →</span>
                                </p>
                            </div>
                        </div>
                    </GlassCard>
                </div>

                {/* Actions & History Section */}
                <div className="lg:col-span-8 space-y-8">
                    {/* Quick Actions Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {quickActions.map((action) => (
                            <motion.button
                                key={action.id}
                                whileHover={{ y: -5, scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setActiveModal(action.id)}
                                className="glass p-6 rounded-3xl flex flex-col items-center justify-center gap-4 border-white/5 hover:border-white/10 transition-all group"
                            >
                                <div className={`p-4 rounded-2xl ${action.color} text-white shadow-xl shadow-current/10 group-hover:scale-110 transition-transform`}>
                                    <action.icon size={24} />
                                </div>
                                <span className="text-[10px] font-black text-white uppercase tracking-widest text-center">{action.label}</span>
                            </motion.button>
                        ))}
                    </div>

                    {/* Current Order Status */}
                    <GlassCard title="Estatus de Pedido" subtitle="Folio: #ORD-7721" icon={<Clock size={18} />}>
                        <div className="space-y-6">
                            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-white/40 px-2">
                                <span>Pedido</span>
                                <span>Planta</span>
                                <span>Ruta</span>
                                <span>Entrega</span>
                            </div>

                            <div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "65%" }}
                                    className="absolute top-0 left-0 h-full bg-cyan-500 neon-glow-cyan"
                                />
                            </div>

                            <div className="flex items-center gap-6 p-4 bg-white/5 rounded-2xl border border-white/10">
                                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-400/20">
                                    <Truck size={24} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-[10px] font-black text-cyan-400 uppercase tracking-widest leading-none mb-1">En Ruta de Entrega</p>
                                    <p className="text-sm font-bold text-white uppercase tracking-tight">Camión T-105 • Distancia: 2.4 KM</p>
                                </div>
                                <motion.button
                                    whileHover={{ x: 3 }}
                                    className="text-white/40 hover:text-white"
                                >
                                    <ChevronRight />
                                </motion.button>
                            </div>
                        </div>
                    </GlassCard>
                </div>
            </div>

            {/* Modals Simulation */}
            <AnimatePresence>
                {activeModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setActiveModal(null)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-lg glass-violet rounded-3xl overflow-hidden shadow-2xl border border-white/10"
                        >
                            <div className="scanline opacity-20" />
                            <div className="p-8 space-y-6 relative z-10">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-2xl font-black italic tracking-tighter text-white uppercase leading-none">
                                            {quickActions.find(a => a.id === activeModal)?.label}
                                        </h3>
                                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-2 px-0.5">Módulo de Usuario</p>
                                    </div>
                                    <button
                                        onClick={() => setActiveModal(null)}
                                        className="p-2 rounded-xl bg-white/5 text-white/40 hover:text-white transition-colors"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="py-10 text-center space-y-6">
                                    <div className="w-20 h-20 rounded-3xl bg-violet-500/20 flex items-center justify-center text-violet-400 border border-violet-400/30 mx-auto">
                                        <Cpu size={40} className="animate-pulse" />
                                    </div>
                                    <div className="space-y-2">
                                        <p className="text-xl font-bold text-white uppercase tracking-tight italic">Módulo bajo mantenimiento</p>
                                        <p className="text-sm text-white/50 max-w-[280px] mx-auto leading-relaxed">
                                            Estamos actualizando los protocolos de seguridad de la red para garantizar su soberanía operativa.
                                        </p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setActiveModal(null)}
                                    className="w-full py-4 bg-violet-600 hover:bg-violet-700 text-white font-black italic tracking-tighter uppercase rounded-2xl transition-all shadow-xl shadow-violet-600/20"
                                >
                                    ENTENDIDO
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
