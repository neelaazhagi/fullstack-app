export declare function scryptHash(password: string): Promise<string>;
export declare function verifyScryptHash(password: string, stored: string): Promise<boolean>;
export declare function base64url(input: Buffer | string): string;
export declare function signPayload(payload: object, secret: string, expiresInSeconds?: number): string;
export declare function verifyToken(token: string, secret: string): {
    valid: boolean;
    reason: string;
    payload?: undefined;
} | {
    valid: boolean;
    payload: any;
    reason?: undefined;
};
