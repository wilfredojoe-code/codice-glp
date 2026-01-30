"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
    Building2,
    Truck,
    ShoppingCart,
    ShieldCheck,
    Globe,
    ArrowRight,
    Cpu,
    Lock,
    User,
    X,
    AlertCircle
} from "lucide-react";
import { useAppContext } from "@/context/app-context";
import { GlassCard } from "@/components/ui/glass-card";
import { useState } from "react";
import { validateUser, getRoleMapping } from "@/auth/login-logic";

export default function LandingView() {
    const { login } = useAppContext();
    const [showLogin, setShowLogin] = useState(false);
    const [nickname, setNickname] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(false);

        setTimeout(() => {
            const user = validateUser(nickname, password);
            if (user) {
                const mappedRole = getRoleMapping(user.role);
                login(mappedRole, user.role, user.nickname);
            } else {
                setError(true);
                setLoading(false);
            }
        }, 1200);
    };

    const accessPoints = [
        {
            id: "public",
            title: "Ente Público",
            subtitle: "Supervisión Ministerial y Control de Soberanía",
            icon: Globe,
            color: "cyan",
            desc: "Acceso a métricas nacionales, recaudación y eficiencia de distribución estatal."
        },
        {
            id: "private",
            title: "Empresa Privada",
            subtitle: "Gestión Operativa e Industrial",
            icon: ShieldCheck,
            color: "violet",
            desc: "Administración de flota privada, inventarios de planta y facturación comercial."
        },
        {
            id: "dispatcher",
            title: "Despacho",
            subtitle: "Operaciones en Campo y Logística",
            icon: Truck,
            color: "amber",
            desc: "Herramientas para conductores y técnicos: trazabilidad QR/RFID y milla final."
        },
        {
            id: "consumer",
            title: "Consumidor",
            subtitle: "Portal de Usuario B2C/B2B",
            icon: ShoppingCart,
            color: "cyan",
            desc: "Solicitud de recargas, monitoreo de telemetría y gestión de cilindros."
        },
    ];

    return (
        <div className="min-h-screen bg-background relative overflow-hidden flex flex-col font-sans">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-500/10 blur-[120px] rounded-full" />
                <div className="scanline opacity-10" />
            </div>

            {/* Header */}
            <nav className="container mx-auto px-8 py-10 flex justify-between items-center relative z-10">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 border border-cyan-400/30 neon-glow-cyan">
                        <Cpu size={28} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-black italic tracking-tighter text-white leading-tight">
                            SISTEMA DE GESTIÓN Y CONTROL <span className="text-cyan-400">GLP</span>
                        </h1>
                        <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.3em]">República Bolivariana de Venezuela</p>
                    </div>
                </div>
                <div className="hidden md:flex items-center gap-8">
                    <button
                        onClick={() => setShowLogin(true)}
                        className="px-6 py-2.5 rounded-xl border border-white/10 text-[10px] font-black text-white/60 uppercase tracking-widest hover:text-white hover:bg-white/5 transition-all"
                    >
                        ADMINISTRADOR / LOGIN MAESTRO
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="flex-1 container mx-auto px-8 flex flex-col items-center justify-center text-center relative z-10 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl"
                >
                    <span className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-cyan-400 uppercase tracking-[0.4em] mb-6 inline-block">
                        Módulo de Acceso Unificado 2026
                    </span>
                    <h2 className="text-6xl md:text-8xl font-black italic tracking-tighter text-white leading-[0.9] mb-8">
                        EL FUTURO DEL <span className="text-cyan-400">GAS</span> EN TUS MANOS
                    </h2>
                    <p className="text-xl text-white/50 font-medium max-w-2xl mx-auto leading-relaxed mb-16 uppercase tracking-tight">
                        Plataforma unificada de telemetría IoT e Inteligencia Artificial para la trazabilidad nacional de hidrocarburos.
                    </p>
                </motion.div>

                {/* Access Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-7xl">
                    {accessPoints.map((point, i) => (
                        <motion.div
                            key={point.id}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + (i * 0.1), duration: 0.5 }}
                            onClick={() => setShowLogin(true)}
                            className="group cursor-pointer"
                        >
                            <GlassCard
                                className="h-full border-none bg-white/[0.02] hover:bg-white/[0.05] transition-all group-hover:scale-[1.02]"
                                variant={point.color as any}
                            >
                                <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center transition-all ${point.color === 'cyan' ? 'bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-black' :
                                    point.color === 'violet' ? 'bg-violet-500/10 text-violet-400 group-hover:bg-violet-500 group-hover:text-black' :
                                        'bg-amber-500/10 text-amber-400 group-hover:bg-amber-500 group-hover:text-black'
                                    }`}>
                                    <point.icon size={28} />
                                </div>
                                <h4 className="text-xl font-black italic tracking-tighter text-white uppercase group-hover:translate-x-1 transition-transform">{point.title}</h4>
                                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-1 mb-4">{point.subtitle}</p>
                                <p className="text-xs text-white/50 leading-relaxed font-medium mb-6">{point.desc}</p>

                                <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest transition-opacity ${point.color === 'cyan' ? 'text-cyan-400' : point.color === 'violet' ? 'text-violet-400' : 'text-amber-400'
                                    }`}>
                                    Iniciar Sesión <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Login Modal */}
            <AnimatePresence>
                {showLogin && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowLogin(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-md glass p-10 rounded-[2.5rem] border border-white/10"
                        >
                            <div className="scanline opacity-20" />
                            <button
                                onClick={() => setShowLogin(false)}
                                className="absolute top-6 right-6 p-2 rounded-xl text-white/20 hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>

                            <div className="text-center mb-10">
                                <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 border border-cyan-400/30 mx-auto mb-6">
                                    <Lock size={32} />
                                </div>
                                <h3 className="text-3xl font-black italic tracking-tighter text-white uppercase">Ingresa tus <span className="text-cyan-400">Credenciales</span></h3>
                                <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest mt-2"></p>
                            </div>

                            <form onSubmit={handleLogin} autoComplete="off" action="javascript:void(0);" className="space-y-6 relative z-10">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-4">Nombre de Usuario</label>
                                    <div className="relative">
                                        <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                                        <input
                                            required
                                            type="text"
                                            value={nickname}
                                            onChange={(e) => setNickname(e.target.value)}
                                            placeholder="Nickname"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all placeholder:text-white/10 tracking-tighter"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-4">Clave de Acceso</label>
                                    <div className="relative">
                                        <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" />
                                        <input
                                            required
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            placeholder="Password"
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all placeholder:text-white/10 tracking-tighter"
                                        />
                                    </div>
                                </div>

                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="flex justify-center items-center gap-2 text-red-400 text-[10px] font-black uppercase tracking-widest"
                                    >
                                        <AlertCircle size={14} /> Credenciales Inválidas
                                    </motion.div>
                                )}

                                <button
                                    disabled={loading}
                                    type="submit"
                                    className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-900 text-white font-black italic tracking-tighter py-5 rounded-2xl shadow-2xl shadow-cyan-600/30 transition-all text-lg flex items-center justify-center gap-3"
                                >
                                    {loading ? (
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>ENTRAR AL SISTEMA <ArrowRight size={20} /></>
                                    )}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Footer */}
            <footer className="container mx-auto px-8 py-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10 text-white/30 text-[10px] font-bold uppercase tracking-widest">
                <p>© 2026 Ministerio del Poder Popular para el Petróleo - PDVSA Gas</p>
                <div className="flex gap-8">
                    <span className="hover:text-cyan-400 cursor-pointer transition-colors text-[9px]">Soberanía Energética</span>
                    <span className="hover:text-cyan-400 cursor-pointer transition-colors text-[9px]">Seguridad Nacional</span>
                </div>
            </footer>
        </div>
    );
}
