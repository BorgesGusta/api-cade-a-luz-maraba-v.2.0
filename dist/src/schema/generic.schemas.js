import { z } from "zod";
// Para rotas como /complaints/:id
export const paramsWithIdSchema = z.object({
    id: z.coerce.number().int().min(1)
});
// Para rotas como /users/:cpf
export const paramsWithCpfSchema = z.object({
    cpf: z.string().length(11) // Ou a validação de CPF que você preferir
});
// Para a rota PUT /complaints/:id
export const bodyWithStatusSchema = z.object({
    status: z.enum(["ABERTO", "EM_ANDAMENTO", "RESOLVIDO"])
});
//# sourceMappingURL=generic.schemas.js.map