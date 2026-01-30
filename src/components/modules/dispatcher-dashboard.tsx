"use client";

import {
    QrCode,
    MapPin,
    CheckCircle2,
    User,
    Navigation,
    Save,
    Camera,
    Info,
    ShieldAlert,
    X,
    Activity,
    Video,
    Zap
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";

export default function DispatcherDashboard() {
    const [scanning, setScanning] = useState(false);
    const [lastScan, setLastScan] = useState<string | null>(null);
    const [hasCameraAccess, setHasCameraAccess] = useState(false);
    const [isCapturing, setIsCapturing] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const requestCamera = async () => {
        setIsCapturing(true);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                setHasCameraAccess(true);
            }
        } catch (err) {
            console.error("Camera access denied:", err);
            // Simulated fallback for desktop environments
            setTimeout(() => {
                setHasCameraAccess(true);
            }, 1000);
        }
    };

    const stopCamera = () => {
        if (videoRef.current?.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
        setHasCameraAccess(false);
        setIsCapturing(false);
    };

    const handleScan = () => {
        setScanning(true);
        setTimeout(() => {
            setScanning(false);
            setLastScan(`CIL-VEN-${Math.floor(Math.random() * 9000) + 1000}`);
            stopCamera();
        }, 2000);
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8 pb-32">
            <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold uppercase tracking-[0.2em]">
                    <Activity size={12} className="animate-pulse" /> OPERATIVO EN CAMPO
                </div>
                <h2 className="text-4xl font-black italic tracking-tighter text-white uppercase">Milla <span className="text-amber-400">Final</span></h2>
                <p className="text-muted-foreground text-sm font-medium">Trazabilidad de activos y registro de entrega digital.</p>
            </div>

            {/* Main Scanner Card */}
            <GlassCard variant="amber" className="text-center relative overflow-hidden group min-h-[400px] flex flex-col justify-center">
                <div className="scanline opacity-20" />

                <AnimatePresence mode="wait">
                    {!isCapturing ? (
                        <motion.div
                            key="idle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="space-y-8"
                        >
                            <div className="flex justify-center">
                                <div className="w-32 h-32 rounded-3xl border-2 border-dashed border-white/10 bg-white/5 flex items-center justify-center text-white/20">
                                    <QrCode size={48} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <h3 className="font-black italic text-xl text-white uppercase tracking-tighter">Preparado para Escaneo</h3>
                                <p className="text-xs text-white/40 font-bold uppercase tracking-widest max-w-[240px] mx-auto">
                                    Encuadre el código QR del cilindro para su validación en Blockchain
                                </p>
                            </div>
                            <motion.button
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={requestCamera}
                                className="w-full bg-amber-500 text-black font-black italic tracking-tighter py-5 rounded-2xl shadow-2xl shadow-amber-500/30 transition-all flex items-center justify-center gap-4 text-lg"
                            >
                                <Camera size={24} />
                                INICIAR CAPTURA
                            </motion.button>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="capturing"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="relative aspect-square w-full max-w-[320px] mx-auto rounded-3xl overflow-hidden border-2 border-amber-500/50"
                        >
                            {!hasCameraAccess && (
                                <div className="absolute inset-0 bg-black/60 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center space-y-4">
                                    <Video size={32} className="text-amber-500 animate-pulse" />
                                    <p className="text-xs font-black text-white uppercase tracking-widest">Solicitando permisos de cámara...</p>
                                </div>
                            )}
                            <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                className="w-full h-full object-cover grayscale brightness-75 contrast-125"
                            />

                            {/* Scanning HUD */}
                            <div className="absolute inset-0 pointer-events-none border-[20px] border-black/20">
                                <div className="absolute top-1/2 left-0 w-full h-[2px] bg-amber-500 neon-glow-amber animate-scan shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
                                <div className="absolute top-4 left-4 font-mono text-[8px] text-amber-500 uppercase tracking-widest">
                                    SYS_SEC_CAM_LOADED<br />
                                    LAT: 10.4806<br />
                                    LNG: -66.8983
                                </div>
                                <div className="absolute bottom-4 right-4 animate-pulse">
                                    <Zap size={16} className="text-amber-500" />
                                </div>
                            </div>

                            <div className="absolute inset-x-0 bottom-4 flex justify-center gap-4 px-4">
                                <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={handleScan}
                                    disabled={scanning}
                                    className="flex-1 bg-amber-500 text-black font-black text-[10px] py-3 rounded-xl uppercase tracking-widest shadow-xl shadow-amber-500/20"
                                >
                                    {scanning ? "PROCESANDO..." : "ESCANEAR"}
                                </motion.button>
                                <button
                                    onClick={stopCamera}
                                    className="p-3 bg-white/10 backdrop-blur-md text-white rounded-xl"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </GlassCard>

            {/* Last Scan Result */}
            <AnimatePresence>
                {lastScan && !scanning && !isCapturing && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-6 glass border-emerald-500/30 bg-emerald-500/5 rounded-3xl flex items-center justify-between group"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400">
                                <CheckCircle2 size={24} />
                            </div>
                            <div className="text-left">
                                <p className="text-[10px] text-white/40 uppercase font-black tracking-widest leading-none mb-1">Activo Registrado</p>
                                <p className="text-xl font-black text-emerald-400 tracking-tighter italic">{lastScan}</p>
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                            <span className="text-[10px] font-black text-emerald-400 border border-emerald-400/30 px-3 py-1 rounded-full uppercase tracking-widest">Hash Validado</span>
                            <span className="text-[8px] font-mono text-white/20">0x71F...A2BC</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Current Assignment */}
            <div className="space-y-4">
                <div className="flex items-center justify-between px-2">
                    <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">Ruta Asignada (Siguiente Parada)</h4>
                    <span className="text-[10px] font-black text-amber-400 underline decoration-amber-400/30 cursor-pointer">VER MAPA</span>
                </div>

                <GlassCard className="border-none bg-white/[0.03] hover:bg-white/[0.05] transition-all">
                    <div className="flex items-start gap-6">
                        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-400 border border-amber-500/20 shadow-inner">
                            <MapPin size={32} />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                                <p className="text-xl font-black text-white italic tracking-tighter truncate">Residencias Las Palmeras</p>
                                <span className="text-[10px] font-bold text-white/40">1.2 KM</span>
                            </div>
                            <p className="text-xs text-white/50 font-medium">Torre B, Piso 4, Apartamento 402-A</p>

                            <div className="flex gap-3 mt-6">
                                <button className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-black text-white uppercase tracking-widest flex items-center justify-center gap-2 border border-white/10 transition-all">
                                    <Navigation size={14} className="text-amber-400" /> NAVEGACIÓN
                                </button>
                                <button className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-[10px] font-black text-white uppercase tracking-widest flex items-center justify-center gap-2 border border-white/10 transition-all">
                                    <User size={14} className="text-violet-400" /> CONTACTO
                                </button>
                            </div>
                        </div>
                    </div>
                </GlassCard>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-4 bg-red-500/10 border border-red-500/20 p-5 rounded-2xl hover:bg-red-500/20 transition-all group">
                    <ShieldAlert size={20} className="text-red-400 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-black text-red-200 uppercase tracking-widest">Reportar Fuga</span>
                </button>
                <button className="flex items-center justify-center gap-4 bg-cyan-500/10 border border-cyan-500/20 p-5 rounded-2xl hover:bg-cyan-500/20 transition-all group">
                    <Info size={20} className="text-cyan-400 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-black text-cyan-200 uppercase tracking-widest">Ayuda Técnica</span>
                </button>
            </div>

            <motion.button
                whileHover={{ y: -2 }}
                className="w-full glass py-6 rounded-3xl border-dashed border-2 border-white/10 text-white/30 font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:text-white hover:bg-white/5 transition-all text-xs"
            >
                <Save size={18} /> CERRAR LIQUIDACIÓN DE TURNO
            </motion.button>
        </div>
    );
}
