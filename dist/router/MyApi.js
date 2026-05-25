import Router from 'express';
import { MyapiController } from '../controller/MyApiController';
var myapi = Router();
myapi.get('/myapi', MyapiController);
export default myapi;
//# sourceMappingURL=MyApi.js.map