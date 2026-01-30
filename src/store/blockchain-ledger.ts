export interface ClientRecord {
    id: number;
    rif: string;
    razonSocial: string;
    region: string;
    ciudad: string;
    codigoPostal: string;
    direccion: string;
    registrar: string; // Empresa que identifica al cliente (ej: Domegas)
    timestamp: string;
}

export const clientLedger: ClientRecord[] = [];
