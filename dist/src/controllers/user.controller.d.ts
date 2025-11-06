import { FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";
import { loginSchema } from "../schema/login-schema.js";
import { userSchema, updateUserSchema } from "../schema/user-schema.js";
import { paramsWithCpfSchema } from "../schema/generic.schemas.js";
type LoginBody = z.infer<typeof loginSchema>;
type UserBody = z.infer<typeof userSchema>;
type UpdateUserBody = z.infer<typeof updateUserSchema>;
type ParamsWithCpf = z.infer<typeof paramsWithCpfSchema>;
export declare function handleCreateUser(request: FastifyRequest<{
    Body: UserBody;
}>, reply: FastifyReply): Promise<never>;
export declare function handleLogin(request: FastifyRequest<{
    Body: LoginBody;
}>, reply: FastifyReply): Promise<never>;
export declare function handleGetUserByCpf(request: FastifyRequest<{
    Params: ParamsWithCpf;
}>, reply: FastifyReply): Promise<never>;
export declare function handleGetAllUsers(request: FastifyRequest, reply: FastifyReply): Promise<never>;
export declare function handleUpdateUser(request: FastifyRequest<{
    Params: ParamsWithCpf;
    Body: UpdateUserBody;
}>, reply: FastifyReply): Promise<never>;
export declare function handleDeleteUser(request: FastifyRequest<{
    Params: ParamsWithCpf;
}>, reply: FastifyReply): Promise<never>;
export {};
//# sourceMappingURL=user.controller.d.ts.map