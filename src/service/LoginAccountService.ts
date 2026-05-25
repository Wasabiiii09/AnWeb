import { prisma } from "../lib/prisma"

export const LoginAccountService = {
    async LoginAccountS(username: string) {
        const LoginAccount = prisma.user.findUnique({
            where: { username: username }
        })
        return LoginAccount
    }
}