import Router from "express";
import { AnimeSearchingController } from "../controller/AnimeSearchingController";
var animesearching = Router();
animesearching.get('/search/anime', AnimeSearchingController);
export default animesearching;
//# sourceMappingURL=AnimeSearching.js.map