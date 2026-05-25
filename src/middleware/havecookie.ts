import type { NextFunction, Request, Response } from "express";

export const HaveCookie = async (req: Request, res: Response, next: NextFunction) => {
    if(req.session.userid) {
        return res.status(401).redirect('/')
    }
    next()
}