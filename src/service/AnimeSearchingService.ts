import { prisma } from "../lib/prisma"

export const AnimeSearchingService = {
    async AnimeSearching(animename: string){
        const allAnimes = await prisma.anime.findMany()
        
        if (!animename || animename.trim() === '') {
            return allAnimes
        }
        
        const searchTerm = animename.toLowerCase()
        
        const filteredAnimes = allAnimes.filter(anime => {
            const title = anime.title.toLowerCase()
            
            let matches = 0
            for (let char of searchTerm) {
                if (title.includes(char)) {
                    matches++
                }
            }
            
            const matchPercentage = matches / searchTerm.length
            return matchPercentage >= 0.7
        })
        
        filteredAnimes.sort((a, b) => {
            const aTitle = a.title.toLowerCase()
            const bTitle = b.title.toLowerCase()
            let aMatches = 0, bMatches = 0
            
            for (let char of searchTerm) {
                if (aTitle.includes(char)) aMatches++
                if (bTitle.includes(char)) bMatches++
            }
            return bMatches - aMatches
        })
        
        return filteredAnimes
    }
}