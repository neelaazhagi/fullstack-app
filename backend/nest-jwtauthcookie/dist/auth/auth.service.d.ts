import { UsersService } from '../users/users.service';
export declare class AuthService {
    private usersService;
    constructor(usersService: UsersService);
    private ACCESS_SECRET;
    private REFRESH_SECRET;
    createAccessToken(user: {
        userId: number;
        email: string;
    }): string;
    createRefreshToken(): string;
    verifyAccessToken(token: string): {
        valid: boolean;
        reason: string;
        payload?: undefined;
    } | {
        valid: boolean;
        payload: any;
        reason?: undefined;
    };
    rotateRefreshToken(userId: number): Promise<string>;
    useRefreshToken(userId: number, token: string): Promise<string | null>;
}
