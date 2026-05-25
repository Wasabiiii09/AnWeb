import { prisma } from "../lib/prisma"

export const GetAllAnimeService = {
  async GetAllAnimeS() {

    const count = await prisma.anime.count()

    const randomSkip = Math.floor(
      Math.random() * Math.max(count - 8, 0)
    )

    const randomAnime = await prisma.anime.findMany({
      skip: randomSkip,
      take: 8,
    })

    return randomAnime
  }
}