import 'express-session';
declare module 'express-session' {
    interface SessionData {
        userid: number;
    }
}
//# sourceMappingURL=ex-session.d.ts.map