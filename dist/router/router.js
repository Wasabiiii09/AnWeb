import Router from "express";
import pages from "../html/htmlpages";
import registeraccount from "./RegisterAccount";
import myapi from "./MyApi";
import logout from "./Logout";
import loginaccount from "./LoginAccount";
import getallanime from "./GetAllAnime";
import animesearching from "./AnimeSearching";
var router = Router();
//Anime-Searching
router.use(animesearching);
//Get-All-Animes
router.use(getallanime);
//Logout
router.use(logout);
//MyApi
router.use(myapi);
//Register Account
router.use(registeraccount);
//Login Account
router.use(loginaccount);
// HTML PAGES
router.use(pages);
export default router;
//# sourceMappingURL=router.js.map