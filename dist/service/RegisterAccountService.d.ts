export declare const RegisterAccountService: {
    RegisterAccountS(username: string, passwordHash: string): Promise<{
        username: string;
        passwordHash: string;
        premium: boolean;
        createdAt: Date;
        id: number;
    }>;
};
//# sourceMappingURL=RegisterAccountService.d.ts.map