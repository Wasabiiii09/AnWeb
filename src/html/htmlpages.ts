import Router, { type Request, type Response } from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import { DontHaveCookie } from "../middleware/donthavecookie";
import { HaveCookie } from "../middleware/havecookie";

const pages = Router()

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

pages.get('/', (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, '../../public/HomePage.html'))
})

pages.get('/register', HaveCookie, (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, '../../public/RegisterPage.html'))
})

pages.get('/login', HaveCookie, (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, '../../public/LoginPage.html'))
})

pages.get('/Profile', DontHaveCookie, (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, '../../public/ProfilePage.html'))
})

pages.get('/:anime/sounds', DontHaveCookie, (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, '../../public/MusicPage.html'))
})

export default pages