const DEMO_USERS = require("./demo-users.json");

export interface User {
    nickname: string;
    pass: string;
    role: string;
}

export const validateUser = (nickname: string, pass: string): User | null => {
    const user = DEMO_USERS.find((u: any) => u.nickname === nickname && u.pass === pass);
    return user || null;
};

export const getRoleMapping = (internalRole: string): "public" | "private" | "dispatcher" | "consumer" => {
    switch (internalRole) {
        case "publico": return "public";
        case "privado": return "private";
        case "despachador": return "dispatcher";
        case "superuser": return "private"; // Superusers get private dashboard for demo
        case "supervisor": return "public"; // Supervisors get public dashboard
        default: return "consumer";
    }
};
