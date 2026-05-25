import Router from 'express';
import { LogoutController } from '../controller/LogoutController';
var logout = Router();
logout.post('/logout', LogoutController);
export default logout;
//# sourceMappingURL=Logout.js.map