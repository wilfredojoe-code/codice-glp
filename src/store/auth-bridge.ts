export const authBridge = {
    "domegas_red": { name: "DOMEGAS, C.A.", rif: "J-00034638-2", cp: "1071", loc: "Miranda" },
    "tropigas_admin": { name: "TROPIGAS, S.A.C.A.", rif: "J-00021665-9", cp: "1071", loc: "Miranda" },
    "vengas_corp": { name: "VENGAS, S.A.", rif: "J-00023605-6", cp: "6003", loc: "Anzoátegui" },
    "globalgas_ccs": { name: "GLOBAL GAS, C.A.", rif: "J-30472477-8", cp: "1040", loc: "Dto. Capital" },
    "tonygas_ruta": { name: "TONY GAS, C.A.", rif: "J-30016912-5", cp: "4004", loc: "Zulia" },
    "tigasco_orient": { name: "TIGASCO", rif: "J-08013146-2", cp: "6034", loc: "Anzoátegui" }
};

export type AuthProfile = {
    name: string;
    rif: string;
    cp: string;
    loc: string;
};
