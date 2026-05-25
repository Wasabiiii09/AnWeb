import { prisma } from '../lib/prisma'

export const RegisterAccountService = {
    async RegisterAccountS(
        username: string,
        passwordHash: string
    ) {
        const RegisterAccount = await prisma.user.create({
            data: {
               username,
               passwordHash 
            }
        })
        return RegisterAccount
    }
}