import Router from "express";
import { AnimeSearchingController } from "../controller/AnimeSearchingController";

const animesearching = Router()

animesearching.get('/search/anime', AnimeSearchingController)

export default animesearching