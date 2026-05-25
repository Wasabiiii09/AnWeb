import Router from 'express'
import { LogoutController } from '../controller/LogoutController'

const logout = Router()

logout.post('/logout', LogoutController)

export default logout