import { complaintSchema } from "../schema/complaint-schema.js";
import z from "zod";
type ComplaintPayload = z.infer<typeof complaintSchema>;
export declare const createComplaint: (data: ComplaintPayload, userId: number) => Promise<{
    title: string;
    description: string;
    img: string | null;
    address: string;
    neighborhood: string;
    hour: Date;
    option: import("@prisma/client").$Enums.Option;
    createAt: Date;
    updateAt: Date;
    status: import("@prisma/client").$Enums.Status;
    id: number;
    userId: number;
}>;
export declare const getAllComplaints: () => Promise<({
    user: {
        name: string;
        email: string;
    };
} & {
    title: string;
    description: string;
    img: string | null;
    address: string;
    neighborhood: string;
    hour: Date;
    option: import("@prisma/client").$Enums.Option;
    createAt: Date;
    updateAt: Date;
    status: import("@prisma/client").$Enums.Status;
    id: number;
    userId: number;
})[]>;
export declare const getComplaintById: (id: number) => Promise<({
    user: {
        name: string;
    };
} & {
    title: string;
    description: string;
    img: string | null;
    address: string;
    neighborhood: string;
    hour: Date;
    option: import("@prisma/client").$Enums.Option;
    createAt: Date;
    updateAt: Date;
    status: import("@prisma/client").$Enums.Status;
    id: number;
    userId: number;
}) | null>;
export declare const updateComplaintStatus: (id: number, newStatus: "ABERTO" | "EM_ANDAMENTO" | "RESOLVIDO") => Promise<{
    title: string;
    description: string;
    img: string | null;
    address: string;
    neighborhood: string;
    hour: Date;
    option: import("@prisma/client").$Enums.Option;
    createAt: Date;
    updateAt: Date;
    status: import("@prisma/client").$Enums.Status;
    id: number;
    userId: number;
} | null>;
export declare const deleteComplaint: (id: number) => Promise<true | null>;
export {};
//# sourceMappingURL=complaint.d.ts.map