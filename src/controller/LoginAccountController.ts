import type { Request, Response } from "express";
import type { LoginAccountModel } from "../model/LoginAccountModel";
import { LoginAccountService } from "../service/LoginAccountService";
import argon2 from "argon2";

export const LoginAccountController = async (req: Request, res: Response) => {
    try {
        const { user_name, user_password } = req.body as LoginAccountModel

         if (!user_name?.trim() || !user_password?.trim()) {
            return res.status(404).json({
                message: "Failed to create an account",
                error: 'Bad Request',
                statuscode: 404,
                time: new Date().toISOString(),
                path: req.url
            })
        }

        const SearchUser = await LoginAccountService.LoginAccountS(user_name)

        if(!SearchUser) {
            return res.status(404).json({
                message: 'User not exist',
                error: 'Bad Request',
                statuscode: 404,
                time: new Date().toISOString(),
                path: req.url
            })
        }

        const passwordhashed = await argon2.verify(SearchUser.passwordHash, user_password)

        if(!passwordhashed) {
            return res.status(401).json({
                message: 'Invalid Password',
                error: 'Bad Request',
                statuscode: 401,
                time: new Date().toISOString(),
                path: req.url
            })
        }

        req.session.userid = SearchUser.id
        return res.status(200).redirect('/')
    } catch(err) {
        console.error(err)
        return res.status(500).json({
					message: 'Server Problem',
					error: 'Server Error',
					statuscode: 500,
					time: new Date().toISOString(),
				})
    }
}