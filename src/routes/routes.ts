import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";

import { userSchema } from "../schema/user-schema.js";
import { complaintSchema } from "../schema/complaint-schema.js";


import {
  handleCreateUser,
  handleGetAllUsers,
  handleGetUserByCpf,
  handleUpdateUser,
  handleDeleteUser,
} from "../controllers/user.controller.js";

import {
  handleCreateComplaint,
  handleGetAllComplaints,
  handleGetComplaintById,
  handleUpdateComplaintStatus,
  handleDeleteComplaint,
} from "../controllers/complaint.controller.js";

export async function routes(app: FastifyInstance) {
  // Ativa o provider do Zod
  const server = app.withTypeProvider<ZodTypeProvider>();

  // ROTAS DE USUÁRIOS
  server.post("/users", { schema: { body: userSchema } }, handleCreateUser);

  server.get("/users", handleGetAllUsers);

  server.get("/users/:cpf", handleGetUserByCpf);

  server.put("/users/:cpf", { schema: { body: userSchema.partial() } }, handleUpdateUser);

  server.delete("/users/:cpf", handleDeleteUser);

  // ROTAS DE DENÚNCIAS
  server.post("/complaints", { schema: { body: complaintSchema } }, handleCreateComplaint);

  server.get("/complaints", handleGetAllComplaints);

  server.get("/complaints/:id", handleGetComplaintById);

  server.put("/complaints/:id", { schema: { body: complaintSchema.partial() } }, handleUpdateComplaintStatus);


  server.delete("/complaints/:id", handleDeleteComplaint);
}
