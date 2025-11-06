import { User } from "../types/user.js";
import { hashPassword } from "../utils/argon2.js";
import { prisma } from "../main/prisma.js";
import z from "zod";
import { updateUserSchema } from "../schema/user-schema.js";

type UpdateUserPayload = z.infer<typeof updateUserSchema>;

export const createUser = async (data: User) => {
    const { name, password, email, cpf } = data;

    const haveUser = await prisma.user.findFirst({
        where: { OR: [{ email: email.toLowerCase() }, { cpf }] }
    });

    if (haveUser) {
        return null;
    }

    const hashingPassword = await hashPassword(password);

    const user = await prisma.user.create(
        {
            data: {
                name,
                email: email.toLowerCase(),
                cpf, 
                password: hashingPassword,
                role: "member"
            }
        }
    )
    if (!user) {
        return null;
    }

    return user;
}

export const getUser = async (cpf: string) => {
    const user = await prisma.user.findUnique({
        where: { cpf },
    });
    return user;
};

export const updateUser = async (cpf: string, data: UpdateUserPayload) => {
    
    const updateData: { [key: string]: any } = {};

    if (data.name) updateData.name = data.name;
    if (data.email) updateData.email = data.email.toLowerCase();
    if (data.role) updateData.role = data.role;

    if (data.password) {
        updateData.password = await hashPassword(data.password);
    }

    const updatedUser = await prisma.user.update({
        where: { cpf },
        data: updateData,
    });
    return updatedUser;
};

export const deleteUser = async (cpf: string) => {
    const deletedUser = await prisma.user.delete({
        where: { cpf },
    });
    return deletedUser;
};

export const getAllUsers = async () => {
    const users = await prisma.user.findMany({
        orderBy: {
            id: 'asc' 
        }
    });
    return users;
}