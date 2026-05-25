import type { Request, Response } from "express";

export const LogoutController = async (req: Request, res: Response) => {
    req.session.destroy((err) => {
        if(err) {
            console.error("Session destroy failed:", err);
            res.status(500).json({ message: "Logout failed" });
            return;
        }

        res.clearCookie('UserCookie', {
            httpOnly: true,
            sameSite: "lax",
            secure: false
        })

        res.status(200).redirect('/register')
    })
}