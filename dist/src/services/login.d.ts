import { Login } from "../types/login.js";
export declare const authenticateUser: (data: Login) => Promise<{
    createAt: Date;
    updateAt: Date;
    id: number;
    name: string;
    email: string;
    password: string;
    cpf: string;
    role: string;
} | null>;
//# sourceMappingURL=login.d.ts.map