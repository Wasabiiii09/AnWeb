import Router from "express";
import { RegisterAccountController } from "../controller/RegisterAccountController";
var registeraccount = Router();
registeraccount.post('/register/account', RegisterAccountController);
export default registeraccount;
//# sourceMappingURL=RegisterAccount.js.map