import React from 'react';
import { clientLedger } from '../../store/blockchain-ledger';
import { motion } from 'framer-motion';
import { Building2, MapPin, Database, ArrowLeft, Users, Search } from 'lucide-react';
import { useAppContext } from '@/context/app-context';

export default function CarteraClientes() {
    const { setRole } = useAppContext();

    return (
        <div className="flex flex-col gap-6 p-8 bg-slate-950 min-h-screen text-white">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <div>
                    <h1 className="text-3xl font-black text-emerald-400 uppercase italic tracking-tighter flex items-center gap-3">
                        <Users size={32} /> Cartera de Clientes (Ledger)
                    </h1>
                    <p className="text-slate-400 text-sm">Registro histórico de trazabilidad distribuida</p>
                </div>
                <button
                    onClick={() => setRole("public" as any)}
                    className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-white/40 hover:text-white transition-all flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
                >
                    <ArrowLeft size={14} /> Regresar
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {clientLedger.length > 0 ? (
                    clientLedger.map((client) => (
                        <motion.div
                            key={client.rif}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-slate-900/50 p-6 rounded-3xl border border-slate-800 hover:border-emerald-500/30 transition-all group"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="p-3 bg-emerald-500/10 rounded-2xl group-hover:scale-110 transition-transform">
                                    <Building2 className="text-emerald-400" size={24} />
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-black text-emerald-500/50 uppercase tracking-widest leading-none mb-1">Registro Fiscal</p>
                                    <p className="text-sm font-mono font-bold text-white">{client.rif}</p>
                                </div>
                            </div>

                            <h3 className="text-lg font-black text-white italic truncate mb-2 uppercase">{client.razonSocial}</h3>

                            <div className="space-y-3 pt-4 border-t border-white/5">
                                <div className="flex items-center gap-3 text-slate-400">
                                    <MapPin size={14} className="text-slate-600" />
                                    <span className="text-xs font-bold">{client.ciudad}, {client.region}</span>
                                </div>
                                <div className="flex items-center gap-3 text-emerald-400/70">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500/30">Registrador:</span>
                                    <span className="text-[10px] font-bold">{client.registrar || "DOMÈGAS"}</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-400">
                                    <Database size={14} className="text-slate-600" />
                                    <span className="text-[10px] font-mono opacity-50">BLOCK-ID: {client.id}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))
                ) : (
                    <div className="col-span-full py-20 bg-white/5 rounded-3xl border border-dashed border-white/10 flex flex-col items-center justify-center text-slate-500 italic">
                        <Search size={48} className="mb-4 opacity-20" />
                        <p className="font-bold uppercase tracking-widest text-xs">No hay clientes registrados en el Ledger</p>
                    </div>
                )}
            </div>
        </div>
    );
}
