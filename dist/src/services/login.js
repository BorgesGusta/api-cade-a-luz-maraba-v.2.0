import { prisma } from "../main/prisma.js";
import { verifyPassword } from "../utils/argon2.js";
export const authenticateUser = async (data) => {
    const { email, password } = data;
    const user = await prisma.user.findUnique({
        where: { email: email.toLowerCase() }
    });
    if (!user) {
        return null;
    }
    const isPasswordCorrect = await verifyPassword(user.password, password);
    if (!isPasswordCorrect) {
        return null;
    }
    return user;
};
//# sourceMappingURL=login.js.map