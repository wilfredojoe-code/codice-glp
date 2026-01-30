"use client";

import { useState } from 'react';
import { QrCode, FileText, Printer, MapPin, Building2, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from '@/components/ui/glass-card';

export const QRGenerator = () => {
    const [params, setParams] = useState({ region: '', ciudad: '' });
    const [generating, setGenerating] = useState(false);
    const [lastGenerated, setLastGenerated] = useState<any>(null);

    const generateRandomID = () => Math.floor(10000 + Math.random() * 90000);

    const handleGenerate = () => {
        setGenerating(true);

        // Artificial delay for "processing" feel
        setTimeout(() => {
            const newID = generateRandomID();
            const data = {
                label: "CIL-V-" + newID,
                info: "Cilindro GLP Venezuela - ID: " + newID,
                region: params.region || "N/A",
                ciudad: params.ciudad || "N/A",
                timestamp: new Date().toLocaleString(),
                hash: "0x" + Math.random().toString(16).slice(2, 10).toUpperCase()
            };

            setLastGenerated(data);
            setGenerating(false);
            console.log("Generando PDF e insertando en Libro de Archivo:", data);
        }, 1500);
    };

    return (
        <GlassCard
            variant="cyan"
            title="Trazabilidad Soberana"
            subtitle="Generador de Identidad Digital QR"
            icon={<QrCode size={18} />}
            className="h-full"
        >
            <div className="space-y-6 mt-4">
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">Región de Origen</label>
                        <div className="relative">
                            <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400/50" />
                            <input
                                placeholder="Ej. Oriente"
                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs font-bold text-white focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder:text-white/10 uppercase"
                                onChange={(e) => setParams({ ...params, region: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-white/40 uppercase tracking-widest ml-1">Ciudad / Planta</label>
                        <div className="relative">
                            <Building2 size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400/50" />
                            <input
                                placeholder="Ej. Barcelona"
                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs font-bold text-white focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder:text-white/10 uppercase"
                                onChange={(e) => setParams({ ...params, ciudad: e.target.value })}
                            />
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleGenerate}
                    disabled={generating}
                    className="w-full bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-900 text-white font-black italic tracking-tighter py-4 rounded-xl shadow-xl shadow-cyan-600/20 transition-all flex items-center justify-center gap-3 text-sm uppercase"
                >
                    {generating ? (
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <><Zap size={16} /> Generar Etiqueta QR</>
                    )}
                </button>

                <AnimatePresence>
                    {lastGenerated && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-4 bg-white/5 rounded-2xl border border-cyan-500/30 relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
                                <Printer size={16} className="text-cyan-400 cursor-pointer" onClick={() => alert("Enviando a cola de impresión...")} />
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-16 h-16 bg-white flex items-center justify-center rounded-lg p-1">
                                    {/* Visual representation of a QR */}
                                    <div className="w-full h-full bg-slate-900 flex flex-wrap p-0.5 gap-0.5 opacity-80">
                                        {Array.from({ length: 16 }).map((_, i) => (
                                            <div key={i} className={`flex-1 min-w-[20%] h-1/4 ${Math.random() > 0.5 ? 'bg-cyan-400' : 'bg-transparent'}`} />
                                        ))}
                                    </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-[10px] font-black text-cyan-400 uppercase tracking-widest leading-none mb-1">Activo Generado</p>
                                    <p className="text-sm font-black text-white italic tracking-tighter uppercase">{lastGenerated.label}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="text-[8px] font-mono text-white/30 truncate">{lastGenerated.hash}</span>
                                        <span className="text-[8px] font-bold text-white/20 uppercase tracking-widest">{lastGenerated.timestamp}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </GlassCard>
    );
};
