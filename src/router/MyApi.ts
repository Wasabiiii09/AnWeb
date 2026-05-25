import Router from 'express'
import { MyapiController } from '../controller/MyApiController'

const myapi = Router()

myapi.get('/myapi', MyapiController)

export default myapi