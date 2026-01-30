"use client";

import React, { useState, useEffect } from "react";
import { useAppContext } from "@/context/app-context";
import {
    Cpu,
    Truck,
    User,
    ShoppingCart,
    LayoutDashboard,
    Settings,
    LogOut,
    Bell,
    Globe,
    ShieldCheck
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { getVisibleModules } from "@/auth/navigation-guard";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function MainLayout({ children }: { children: React.ReactNode }) {
    const { role, internalRole, nickname, setRole, folio, logout } = useAppContext();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const allRoles = [
        { id: "public", icon: Globe, label: "E. Pública", color: "cyan" },
        { id: "private", icon: ShieldCheck, label: "E. Privada", color: "violet" },
        { id: "dispatcher", icon: Truck, label: "Despachador", color: "amber" },
        { id: "consumer", icon: ShoppingCart, label: "Consumidor", color: "cyan" },
    ] as const;

    const visibleModuleIds = getVisibleModules(internalRole);
    const visibleRoles = allRoles.filter(r => visibleModuleIds.includes(r.id));

    if (!mounted) return <div className="bg-[#020617] min-h-screen" />;

    return (
        <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans">
            {/* Sidebar */}
            <aside className="w-72 border-r border-white/5 bg-black/20 backdrop-blur-2xl flex flex-col relative z-20">
                <div className="p-8 border-b border-white/5">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 border border-cyan-400/30 neon-glow-cyan">
                            <Cpu size={24} />
                        </div>
                        <h1 className="text-2xl font-black italic tracking-tighter text-white uppercase leading-none">
                            SG<span className="text-cyan-400">-GLP</span>
                        </h1>
                    </div>
                    <p className="text-[10px] text-muted-foreground font-black tracking-[0.2em] uppercase opacity-40">Gestión de Control GLP</p>
                </div>

                <nav className="flex-1 p-6 space-y-8 overflow-y-auto">
                    <div>
                        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] px-2 mb-4">Sectores Operativos</p>
                        <div className="space-y-1.5">
                            {visibleRoles.map((r) => (
                                <button
                                    key={r.id}
                                    onClick={() => setRole(r.id as any)}
                                    className={cn(
                                        "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 group",
                                        role === r.id
                                            ? "bg-white/10 text-white shadow-[0_0_20px_rgba(255,255,255,0.05)] border border-white/10"
                                            : "text-muted-foreground hover:bg-white/5 hover:text-white"
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <r.icon size={18} className={cn(
                                            "transition-colors",
                                            role === r.id ? (r.color === 'cyan' ? 'text-cyan-400' : r.color === 'violet' ? 'text-violet-400' : 'text-amber-400') : "group-hover:text-white"
                                        )} />
                                        <span className="text-sm font-bold tracking-tight">{r.label}</span>
                                    </div>
                                    {role === r.id && (
                                        <motion.div layoutId="active" className="w-1.5 h-1.5 rounded-full bg-cyan-400 neon-glow-cyan" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] px-2 mb-4">Inteligencia Directiva</p>
                        <div className="space-y-1.5">
                            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-white transition-all group">
                                <LayoutDashboard size={18} className="group-hover:text-cyan-400" />
                                <span className="text-sm font-bold tracking-tight">Reportes Avanzados</span>
                            </button>
                            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-white/5 hover:text-white transition-all group">
                                <Settings size={18} className="group-hover:text-cyan-400" />
                                <span className="text-sm font-bold tracking-tight">Configuración</span>
                            </button>
                            {(internalRole === 'superuser' || internalRole === 'supervisor') && (
                                <>
                                    <button
                                        onClick={() => setRole('qr-generator')}
                                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-cyan-400 bg-cyan-500/5 border border-cyan-500/20 hover:bg-cyan-500/10 transition-all group mt-4"
                                    >
                                        <div className="w-6 h-6 flex items-center justify-center border border-cyan-400/50 rounded text-[10px] font-bold">▣</div>
                                        <span className="text-sm font-bold tracking-tight">Generación QR</span>
                                    </button>

                                    <button
                                        onClick={() => setRole('cartera-clientes')}
                                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-emerald-400 bg-emerald-500/5 border border-emerald-500/20 hover:bg-emerald-500/10 transition-all group mt-2"
                                    >
                                        <div className="w-6 h-6 flex items-center justify-center border border-emerald-400/50 rounded text-[10px] font-bold">👥</div>
                                        <span className="text-sm font-bold tracking-tight">Cartera de Clientes</span>
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </nav>

                <div className="p-6 border-t border-white/5 bg-black/40">
                    <div className="flex items-center gap-4 bg-white/5 p-3 rounded-2xl border border-white/10">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center font-black text-xs text-white border border-white/20">
                            {(nickname || "AD").substring(0, 2).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-white truncate">{nickname || "Administrador"}</p>
                            <p className="text-[10px] text-cyan-400/70 font-black uppercase tracking-widest leading-none mt-1">{internalRole || "Control"}</p>
                        </div>
                        <button
                            onClick={logout}
                            className="text-muted-foreground hover:text-red-400 transition-colors p-2"
                        >
                            <LogOut size={16} />
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-cyan-500/[0.03] to-transparent pointer-events-none" />

                <header className="h-20 bg-black/10 backdrop-blur-md flex items-center justify-between px-10 border-b border-white/5 relative z-10">
                    <div className="flex items-center gap-6">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">FOLIO DE SESIÓN</span>
                            <span className="text-xs font-mono font-bold text-white/80 tracking-widest leading-none">
                                {folio || "CARGANDO..."}
                            </span>
                        </div>
                        <div className="h-8 w-[1px] bg-white/5" />
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/5 border border-cyan-400/20">
                            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse neon-glow-cyan" />
                            <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">En Línea</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="text-right flex flex-col hidden sm:flex">
                            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Servidor Regional</span>
                            <span className="text-xs font-bold text-white/80 uppercase">Latam-Gas-Node-01</span>
                        </div>
                        <button className="relative p-2.5 rounded-xl bg-white/5 border border-white/10 text-muted-foreground hover:text-white transition-all group">
                            <Bell size={20} className="group-hover:rotate-12" />
                            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-amber-500 rounded-full border-2 border-background"></span>
                        </button>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto p-10 relative z-0 custom-scrollbar">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={role}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
}
