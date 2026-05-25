import Router from 'express';
import { LoginAccountController } from '../controller/LoginAccountController';
var loginaccount = Router();
loginaccount.post('/login/account', LoginAccountController);
export default loginaccount;
//# sourceMappingURL=LoginAccount.js.map