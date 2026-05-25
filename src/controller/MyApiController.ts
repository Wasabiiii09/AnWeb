import type { Request, Response } from "express";
import { MyApiService } from "../service/MyApiService";

export const MyapiController = async (req: Request, res: Response) => {
    try {
        const UserId = req.session.userid

        if (!UserId) {
            return res.status(401).json({ message: 'Nicht eingeloggt' })
		}

        const result = await MyApiService.MyApi(UserId)

        return res.status(200).json({
            id: result?.id,
            username: result?.username
        })
    } catch(err) {
        console.log(err)
        return res.status(500).json({
					message: 'Nothing founde',
					error: 'Bad Request',
					statuscode: 500,
					time: new Date().toISOString(),
					path: req.url,
				})
    }
}