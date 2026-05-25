import type { NextFunction, Request, Response } from "express";

export const DontHaveCookie = async (req: Request, res: Response, next: NextFunction) => {
    if(!req.session.userid) {
        return res.status(401).redirect('/Register')
    }
    next()
}