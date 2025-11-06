import { z } from "zod";
export declare const paramsWithIdSchema: z.ZodObject<{
    id: z.ZodCoercedNumber<unknown>;
}, z.core.$strip>;
export declare const paramsWithCpfSchema: z.ZodObject<{
    cpf: z.ZodString;
}, z.core.$strip>;
export declare const bodyWithStatusSchema: z.ZodObject<{
    status: z.ZodEnum<{
        ABERTO: "ABERTO";
        EM_ANDAMENTO: "EM_ANDAMENTO";
        RESOLVIDO: "RESOLVIDO";
    }>;
}, z.core.$strip>;
//# sourceMappingURL=generic.schemas.d.ts.map