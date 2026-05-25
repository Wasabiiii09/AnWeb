import Router from "express";
import { RegisterAccountController } from "../controller/RegisterAccountController";

const registeraccount = Router()

registeraccount.post('/register/account', RegisterAccountController)

export default registeraccount