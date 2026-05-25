import type { Request, Response } from "express";
import { GetAllAnimeService } from "../service/GetAllAnimeService";

export const GetAllAnimesController = async (req: Request, res: Response) => {
    try {
        const result = await GetAllAnimeService.GetAllAnimeS()
        return res.status(200).json(result)
    } catch(err) {
        console.error(err)
        return res.status(500).json({
					message: 'Error to Get Products',
					error: 'Bad Request',
					statuscode: 500,
					time: new Date().toISOString(),
					path: req.url,
				})
    }
}