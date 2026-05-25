import express from 'express';
import router from './router/router';
import cookieParser from 'cookie-parser';
import session from 'express-session';
import { PORT, Secret } from './config/config';
var app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(cookieParser());
app.use(session({
    name: 'UserCookie',
    secret: Secret,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        maxAge: 1000 * 60 * 60 * 24,
        sameSite: 'lax',
    },
}));
app.use(router);
app.listen(PORT, function () {
    console.log('work');
});
//# sourceMappingURL=index.js.map