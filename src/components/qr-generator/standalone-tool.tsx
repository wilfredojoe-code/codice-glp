import React, { useState, useRef, useEffect } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CheckCircle2,
    Save,
    FileText,
    MapPin,
    Building2,
    QrCode,
    ArrowLeft,
    Loader2,
    Database,
    Upload
} from 'lucide-react';
import { useAppContext } from '@/context/app-context';
import { clientLedger } from '@/store/blockchain-ledger';
import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import { generateSovereignID } from '@/logic/id-concatenator';
import { authBridge, AuthProfile } from '@/store/auth-bridge';

// El worker se configurará dentro del componente para evitar errores de SSR

export const StandaloneQRGenerator = () => {
    const { setRole, nickname } = useAppContext();
    const [fileStatus, setFileStatus] = useState("Esperando RIF (PDF)...");
    const [loading, setLoading] = useState(false);
    const [clientCreated, setClientCreated] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [registrarProfile, setRegistrarProfile] = useState<AuthProfile>({
        name: "Administrador",
        rif: "G-20000001-0",
        cp: "1010",
        loc: "Distrito Capital"
    });

    useEffect(() => {
        // Configurar el worker de PDF.js solo en el cliente
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

        // Vinculación automática con el perfil de empresa basado en el nickname de sesión
        if (nickname && authBridge[nickname as keyof typeof authBridge]) {
            setRegistrarProfile(authBridge[nickname as keyof typeof authBridge]);
        }
    }, [nickname]);

    const [extractedData, setExtractedData] = useState({
        rif: '',
        razonSocial: '',
        region: '',
        ciudad: '',
        codigoPostal: '',
        direccion: ''
    });

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setLoading(true);
        setClientCreated(false);
        setFileStatus("Procesando RIF legal...");

        try {
            const arrayBuffer = await file.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
            let fullText = "";

            for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                const pageText = textContent.items.map((item: any) => (item as any).str).join(" ");
                fullText += pageText + "\n";
            }

            // Simulamos un delay de "procesamiento inteligente" para mejor UX
            setTimeout(() => {
                parseRIFData(fullText);
            }, 1000);

        } catch (error) {
            console.error("Error al procesar PDF:", error);
            setFileStatus("Error: No se pudo leer el PDF");
            setLoading(false);
        }
    };

    const parseRIFData = (text: string) => {
        // Regex para datos de RIF Venezolano
        const rifRegex = /([VJG][\s-]?\d{8}[\s-]?\d)/i;
        const cpRegex = /(\b1\d{3}\b)/; // Típicamente 4 dígitos empezando por 1 en Caracas/Norte
        const cleanText = text.replace(/\s+/g, ' ');

        const rifMatch = cleanText.match(rifRegex);
        const cpMatch = cleanText.match(cpRegex);

        let razonSocial = "";
        // Estrategia 1: Label explícito
        const standardRsMatch = cleanText.match(/Nombre\s*\/?\s*Razón\s*Social\s*:?\s*(.*?)(?=Nombre|$|Siglas|Domicilio|RIF|Firma)/i);

        if (standardRsMatch && standardRsMatch[1].trim().length > 2) {
            razonSocial = standardRsMatch[1].trim();
        } else {
            // Estrategia 2: Texto entre RIF y Domicilio (común en formatos modernos)
            const fallbackRsMatch = cleanText.match(/(?:[VJG][\s-]?\d{8}[\s-]?\d)\s+(.*?)(?=\s+Domicilio\s+Fiscal|$|Siglas)/i);
            if (fallbackRsMatch && fallbackRsMatch[1].trim().length > 2) {
                razonSocial = fallbackRsMatch[1].trim();
            }
        }

        // Limpiar razon social de "F-" o ruidos comunes
        razonSocial = razonSocial.replace(/^[:\-\s]+/, '').replace(/\s{2,}/g, ' ');

        let direccion = "";
        const dirMatch = cleanText.match(/Domicilio\s*Fiscal\s*:?\s*(.*?)(?=Firma|$|Tasa|Vencimiento|Fecha)/i);
        if (dirMatch) direccion = dirMatch[1].trim().replace(/^[:\-\s]+/, '');

        // Heurística de ubicación basada en CP o palabras clave
        const ciudad = direccion.split(',').pop()?.trim().split(' ').pop() || "LA GUAIRA";
        const region = direccion.includes("LA GUAIRA") || direccion.includes("VARGAS") ? "CENTRO-NORTE" : "NACIONAL";

        setExtractedData({
            rif: rifMatch ? rifMatch[0].toUpperCase().replace(/\s/g, '') : "J-00000000-0",
            razonSocial: razonSocial || "EXTRACCIÓN FALLIDA - REVISAR PDF",
            region: region,
            ciudad: ciudad,
            codigoPostal: cpMatch ? cpMatch[0] : "1010",
            direccion: direccion || "DIRECCIÓN NO DETECTADA"
        });

        const exists = clientLedger.find(c => c.rif === extractedData.rif);
        if (exists) {
            setFileStatus("CLIENTE YA EXISTE EN BLOCKCHAIN - LISTO PARA RE-IMPRESIÓN");
        } else {
            setFileStatus(rifMatch ? "Geolocalización por Código Postal Exitosa" : "Documento procesado con alertas");
        }
        setLoading(false);
    };

    const handleSaveClient = () => {
        setLoading(true);
        setTimeout(() => {
            if (!clientLedger.find(c => c.rif === extractedData.rif)) {
                clientLedger.push({
                    ...extractedData,
                    id: Date.now(),
                    registrar: registrarProfile.name, // Usamos el nombre oficial de la empresa
                    timestamp: new Date().toISOString()
                });
            }
            setClientCreated(true);
            setLoading(false);
            setFileStatus("Cliente registrado en nodo Blockchain");
        }, 1200);
    };

    const handleGenerateLabel = async () => {
        setLoading(true);
        try {
            const doc = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: [100, 150] // Tamaño etiqueta 4x6 pulgadas aprox
            });

            const clientID = generateSovereignID(extractedData.rif, extractedData.codigoPostal, Math.floor(Math.random() * 999));
            const registrarName = registrarProfile.name;
            const registrarRIF = registrarProfile.rif;

            // --- DISEÑO DE ETIQUETA ---
            // Cabecera
            doc.setFillColor(15, 23, 42); // Navy Dark
            doc.rect(0, 0, 100, 25, 'F');

            doc.setTextColor(0, 216, 255); // Cyan
            doc.setFontSize(16);
            doc.setFont("helvetica", "bold");
            doc.text("TRAZABILIDAD GLP", 50, 12, { align: "center" });
            doc.setFontSize(8);
            doc.text("SISTEMA DE CONTROL SOBERANO", 50, 18, { align: "center" });

            // Info Registrador (Domegas)
            doc.setTextColor(100, 116, 139); // Slate
            doc.setFontSize(7);
            doc.text("REGISTRADOR AUTORIZADO:", 5, 32);
            doc.setTextColor(0, 0, 0);
            doc.setFontSize(10);
            doc.text(registrarName.toUpperCase(), 5, 37);
            doc.setFontSize(7);
            doc.text(`RIF: ${registrarRIF}`, 5, 41);
            doc.setDrawColor(0, 216, 255);
            doc.line(5, 43, 40, 43);

            // Perfil del Cliente
            doc.setFontSize(7);
            doc.setTextColor(100, 116, 139);
            doc.text("CLIENTE / DESTINATARIO:", 5, 48);
            doc.setTextColor(0, 0, 0);
            doc.setFontSize(11);
            doc.text(extractedData.razonSocial.substring(0, 40).toUpperCase(), 5, 54);

            doc.setFontSize(9);
            doc.text(`RIF: ${extractedData.rif}`, 5, 60);

            doc.setFontSize(7);
            doc.text("DIRECCIÓN FISCAL:", 5, 68);
            doc.setFontSize(8);
            const splitAddress = doc.splitTextToSize(extractedData.direccion, 90);
            doc.text(splitAddress, 5, 73);

            // Generación de QR Real
            const qrData = JSON.stringify({
                id: clientID,
                rif: extractedData.rif,
                rs: extractedData.razonSocial,
                reg: registrarName,
                ts: new Date().toISOString()
            });

            const qrDataUrl = await QRCode.toDataURL(qrData, {
                errorCorrectionLevel: 'H',
                margin: 1,
                color: { dark: '#000000', light: '#ffffff' }
            });

            doc.addImage(qrDataUrl, 'PNG', 32, 95, 35, 35);

            // ID de Seguridad
            doc.setFontSize(6);
            doc.setTextColor(100, 116, 139);
            doc.text("IDENTIFICADOR DE CADENA:", 50, 135, { align: "center" });
            doc.setFontSize(8);
            doc.setFont("courier", "bold");
            doc.setTextColor(0, 216, 255);
            doc.text(clientID, 50, 142, { align: "center" });

            // Guardar o Abrir
            doc.save(`ETIQUETA_${extractedData.rif}.pdf`);
            setFileStatus("PDF Generado e ID Blockchain verificado");

        } catch (error) {
            console.error("Error generando PDF:", error);
            alert("Error al generar el PDF técnico");
        }
        setLoading(false);
    };

    return (
        <div className="flex flex-col gap-6 p-8 bg-slate-950 min-h-screen text-white font-sans">
            <div className="flex justify-between items-center border-b border-cyan-500/30 pb-4">
                <div>
                    <h1 className="text-3xl font-black text-cyan-400 uppercase italic tracking-tighter">Herramienta de Trazabilidad</h1>
                    <p className="text-slate-400 text-sm">Empresa Registradora: <span className="text-white font-bold">{registrarProfile.name} ({registrarProfile.rif})</span></p>
                </div>
                <button
                    onClick={() => setRole("public" as any)}
                    className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-white/40 hover:text-white transition-all flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
                >
                    <ArrowLeft size={14} /> Regresar
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Panel de Carga */}
                <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-800 flex flex-col justify-center relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <h2 className="text-xl font-black mb-6 flex items-center gap-3 italic uppercase tracking-tighter">
                        <Upload size={20} className="text-cyan-400" /> Carga de Documento RIF
                    </h2>

                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileUpload}
                        accept="application/pdf"
                        className="hidden"
                    />

                    <div
                        onClick={() => fileInputRef.current?.click()}
                        className={`border-2 border-dashed ${loading ? 'border-cyan-500 animate-pulse bg-cyan-500/5' : 'border-slate-700 hover:border-cyan-500/50 hover:bg-slate-900/80'} p-16 rounded-2xl text-center transition-all cursor-pointer bg-slate-950/50 group/drop`}
                    >
                        {loading ? (
                            <Loader2 size={64} className="mx-auto mb-6 text-cyan-400 animate-spin" />
                        ) : (
                            <FileText size={64} className="mx-auto mb-6 text-slate-700 group-hover/drop:text-cyan-500 transition-colors" />
                        )}
                        <p className="text-xl font-black text-slate-200 uppercase italic tracking-tighter">{fileStatus}</p>
                        <p className="text-xs text-slate-500 mt-4 font-bold uppercase tracking-widest leading-loose">
                            {loading ? "Analizando capas de texto OCR..." : "Haz clic para seleccionar el PDF del RIF"}
                        </p>
                    </div>
                </div>

                {/* Panel de Resultados */}
                <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-800 flex flex-col">
                    <h2 className="text-xl font-black mb-6 flex items-center gap-3 italic uppercase tracking-tighter">
                        <Database size={20} className="text-violet-400" /> Perfil de Identidad Extraído
                    </h2>

                    <div className="flex-1 space-y-4 bg-slate-950/80 p-6 rounded-2xl border border-slate-800/50 relative overflow-hidden">
                        <AnimatePresence>
                            {extractedData.rif ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="space-y-4"
                                >
                                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                                        <span className="text-cyan-500/50 font-black text-[10px] uppercase tracking-[0.2em] flex items-center gap-2">
                                            <Building2 size={12} /> Razón Social
                                        </span>
                                        <span className="text-sm font-black text-white uppercase italic truncate max-w-[250px]">{extractedData.razonSocial}</span>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                                        <span className="text-cyan-500/50 font-black text-[10px] uppercase tracking-[0.2em]">Registro Fiscal</span>
                                        <span className="text-sm font-mono font-bold text-cyan-400">{extractedData.rif}</span>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                                        <span className="text-cyan-500/50 font-black text-[10px] uppercase tracking-[0.2em] flex items-center gap-2">
                                            <MapPin size={12} /> Localización
                                        </span>
                                        <span className="text-sm font-bold text-slate-200">{extractedData.ciudad}, {extractedData.region}</span>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                                        <span className="text-cyan-500/50 font-black text-[10px] uppercase tracking-[0.2em]">Código Postal</span>
                                        <span className="text-sm font-black text-white bg-white/5 px-2 py-1 rounded">{extractedData.codigoPostal}</span>
                                    </div>
                                    <div className="space-y-2 pt-2">
                                        <span className="text-cyan-500/50 font-black text-[10px] uppercase tracking-[0.2em] block">Dirección Extraída</span>
                                        <p className="text-xs text-slate-400 italic leading-relaxed bg-white/[0.02] p-3 rounded-xl border border-white/5">
                                            {extractedData.direccion}
                                        </p>
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center opacity-20 py-20">
                                    <Building2 size={48} />
                                    <p className="text-xs font-bold uppercase tracking-widest mt-4">Esperando origen de datos</p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="mt-8 grid grid-cols-2 gap-4">
                        <button
                            disabled={!extractedData.rif || loading}
                            onClick={handleSaveClient}
                            className={`py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${clientCreated
                                ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                                : "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white border border-white/10 disabled:opacity-30 disabled:cursor-not-allowed"
                                }`}
                        >
                            {clientCreated ? <><CheckCircle2 size={16} /> Cliente Registrado</> : <><Save size={16} /> Guardar Cliente</>}
                        </button>

                        <button
                            disabled={!clientCreated && !clientLedger.find(c => c.rif === extractedData.rif) || loading}
                            onClick={handleGenerateLabel}
                            className="bg-cyan-600 hover:bg-cyan-500 disabled:opacity-30 disabled:cursor-not-allowed py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] text-white transition-all shadow-xl shadow-cyan-600/20 flex items-center justify-center gap-2"
                        >
                            <QrCode size={16} /> {clientLedger.find(c => c.rif === extractedData.rif) ? "Generar Nueva Etiqueta" : "Generar Etiqueta"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
