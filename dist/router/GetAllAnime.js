import Router from "express";
import { GetAllAnimesController } from "../controller/GetAllAnimeController";
var getallanime = Router();
getallanime.get('/api/anime', GetAllAnimesController);
export default getallanime;
//# sourceMappingURL=GetAllAnime.js.map