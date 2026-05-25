import { prisma } from "../lib/prisma"

export const MyApiService = {
    async MyApi(userid: number) {
        const myapi = await prisma.user.findUnique({
					where: { id: userid }
				})
        return myapi
    }
}