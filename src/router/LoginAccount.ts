import Router from 'express'
import { LoginAccountController } from '../controller/LoginAccountController'

const loginaccount = Router()

loginaccount.post('/login/account', LoginAccountController)

export default loginaccount