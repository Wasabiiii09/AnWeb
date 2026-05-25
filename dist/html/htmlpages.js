import Router, {} from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import { DontHaveCookie } from "../middleware/donthavecookie";
import { HaveCookie } from "../middleware/havecookie";
var pages = Router();
var __filename = fileURLToPath(import.meta.url);
var __dirname = dirname(__filename);
pages.get('/', function (req, res) {
    res.sendFile(path.join(__dirname, '../../public/HomePage.html'));
});
pages.get('/register', HaveCookie, function (req, res) {
    res.sendFile(path.join(__dirname, '../../public/RegisterPage.html'));
});
pages.get('/login', HaveCookie, function (req, res) {
    res.sendFile(path.join(__dirname, '../../public/LoginPage.html'));
});
pages.get('/Profile', DontHaveCookie, function (req, res) {
    res.sendFile(path.join(__dirname, '../../public/ProfilePage.html'));
});
pages.get('/:anime/sounds', DontHaveCookie, function (req, res) {
    res.sendFile(path.join(__dirname, '../../public/MusicPage.html'));
});
export default pages;
//# sourceMappingURL=htmlpages.js.map