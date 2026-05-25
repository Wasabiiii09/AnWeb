export declare const LoginAccountService: {
    LoginAccountS(username: string): Promise<{
        username: string;
        passwordHash: string;
        premium: boolean;
        createdAt: Date;
        id: number;
    } | null>;
};
//# sourceMappingURL=LoginAccountService.d.ts.map