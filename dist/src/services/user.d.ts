import { User } from "../types/user.js";
import z from "zod";
import { updateUserSchema } from "../schema/user-schema.js";
type UpdateUserPayload = z.infer<typeof updateUserSchema>;
export declare const createUser: (data: User) => Promise<{
    createAt: Date;
    updateAt: Date;
    id: number;
    name: string;
    email: string;
    password: string;
    cpf: string;
    role: string;
} | null>;
export declare const getUser: (cpf: string) => Promise<{
    createAt: Date;
    updateAt: Date;
    id: number;
    name: string;
    email: string;
    password: string;
    cpf: string;
    role: string;
} | null>;
export declare const updateUser: (cpf: string, data: UpdateUserPayload) => Promise<{
    createAt: Date;
    updateAt: Date;
    id: number;
    name: string;
    email: string;
    password: string;
    cpf: string;
    role: string;
}>;
export declare const deleteUser: (cpf: string) => Promise<{
    createAt: Date;
    updateAt: Date;
    id: number;
    name: string;
    email: string;
    password: string;
    cpf: string;
    role: string;
}>;
export declare const getAllUsers: () => Promise<{
    createAt: Date;
    updateAt: Date;
    id: number;
    name: string;
    email: string;
    password: string;
    cpf: string;
    role: string;
}[]>;
export {};
//# sourceMappingURL=user.d.ts.map