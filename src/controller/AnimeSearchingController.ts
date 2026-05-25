import type { Request, Response } from "express";
import { AnimeSearchingService } from "../service/AnimeSearchingService";

export const AnimeSearchingController = async (req: Request, res: Response) => {
    try {
        const animename = req.query.name as string

        const result = await AnimeSearchingService.AnimeSearching(animename)


        return res.status(200).json(result)
    } catch(err) {
        console.log(err)
        res.status(500)
    }
}