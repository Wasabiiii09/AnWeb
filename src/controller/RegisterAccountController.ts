import type { Request, Response } from "express";
import type { RegisterAccountModel } from "../model/RegisterAccountModel";
import argon2 from "argon2";
import { RegisterAccountService } from "../service/RegisterAccountService";

export const RegisterAccountController = async (req: Request, res: Response) => {
    try {
        const { user_name, user_password } = req.body as RegisterAccountModel

        if(!user_name?.trim() || !user_password?.trim()) {
            return res.status(404).json({
                message: "Failed to create an account",
                error: 'Bad Request',
                statuscode: 404,
                time: new Date().toISOString(),
                path: req.url
            })
        }

        const password_hash = await argon2.hash(user_password)

        const result = await RegisterAccountService.RegisterAccountS(
            user_name, 
            password_hash
        )

        req.session.userid = result.id

        return res.status(200).redirect('/')
    } catch(err) {
        console.error(err)
        return res.status(500).json({
            message: "Server Problem",
            error: "Server Error",
            statuscode: 500,
            time: new Date().toISOString()
        })
    }
}