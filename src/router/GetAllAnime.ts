import Router from "express";
import { GetAllAnimesController } from "../controller/GetAllAnimeController";

const getallanime = Router()

getallanime.get('/api/anime',GetAllAnimesController )

export default getallanime