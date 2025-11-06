import { FastifyRequest, FastifyReply } from "fastify";
import { z } from "zod";
import { complaintSchema } from "../schema/complaint-schema.js";
import { paramsWithIdSchema, bodyWithStatusSchema } from "../schema/generic.schemas.js";
type ComplaintBody = z.infer<typeof complaintSchema>;
type ParamsWithId = z.infer<typeof paramsWithIdSchema>;
type BodyWithStatus = z.infer<typeof bodyWithStatusSchema>;
export declare function handleCreateComplaint(request: FastifyRequest<{
    Body: ComplaintBody;
}>, reply: FastifyReply): Promise<never>;
export declare function handleGetAllComplaints(request: FastifyRequest, reply: FastifyReply): Promise<never>;
export declare function handleGetComplaintById(request: FastifyRequest<{
    Params: ParamsWithId;
}>, reply: FastifyReply): Promise<never>;
export declare function handleUpdateComplaintStatus(request: FastifyRequest<{
    Params: ParamsWithId;
    Body: BodyWithStatus;
}>, reply: FastifyReply): Promise<never>;
export declare function handleDeleteComplaint(request: FastifyRequest<{
    Params: ParamsWithId;
}>, reply: FastifyReply): Promise<never>;
export {};
//# sourceMappingURL=complaint.controller.d.ts.map