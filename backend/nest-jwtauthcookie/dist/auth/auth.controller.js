"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const users_service_1 = require("../users/users.service");
const auth_service_1 = require("./auth.service");
let AuthController = class AuthController {
    usersService;
    authService;
    constructor(usersService, authService) {
        this.usersService = usersService;
        this.authService = authService;
    }
    async register(payload) {
        return await this.usersService.register(payload);
    }
    async login(body, res) {
        const user = await this.usersService.validateCredentials(body.email, body.password);
        if (!user)
            return res.status(401).json({ status: false, message: 'Invalid credentials' });
        const accessToken = this.authService.createAccessToken({ userId: user.userId, email: user.email });
        const refreshToken = await this.authService.rotateRefreshToken(user.userId);
        const secureFlag = process.env.COOKIE_SECURE === 'true';
        res.cookie('access_token', accessToken, {
            httpOnly: true,
            secure: secureFlag,
            sameSite: 'lax',
            maxAge: 15 * 60 * 1000,
            path: '/',
        });
        res.cookie('refresh_token', refreshToken, {
            httpOnly: true,
            secure: secureFlag,
            sameSite: 'lax',
            maxAge: 7 * 24 * 3600 * 1000,
            path: '/',
        });
        return res.json({
            status: true,
            message: 'Login successful',
            data: { userId: user.userId, firstName: user.firstName, lastName: user.lastName, email: user.email },
        });
    }
    async refresh(req, res) {
        const refreshToken = req.cookies?.refresh_token;
        const accessToken = req.cookies?.access_token;
        if (!refreshToken || !accessToken)
            return res.status(401).json({ status: false, message: 'Missing tokens' });
        const verified = this.authService.verifyAccessToken(accessToken);
        if (verified.valid)
            return res.json({ status: true, message: 'Access token still valid' });
        const tokenHash = require('crypto').createHash('sha256').update(refreshToken).digest('hex');
        const user = await this.usersService.findByRefreshHash(tokenHash);
        if (!user)
            return res.status(401).json({ status: false, message: 'Invalid refresh token' });
        const newRefresh = await this.authService.rotateRefreshToken(user.userId);
        const newAccess = this.authService.createAccessToken({ userId: user.userId, email: user.email });
        const secureFlag = process.env.COOKIE_SECURE === 'true';
        res.cookie('access_token', newAccess, { httpOnly: true, secure: secureFlag, sameSite: 'lax', maxAge: 15 * 60 * 1000, path: '/' });
        res.cookie('refresh_token', newRefresh, { httpOnly: true, secure: secureFlag, sameSite: 'lax', maxAge: 7 * 24 * 3600 * 1000, path: '/' });
        return res.json({ status: true, message: 'Token refreshed' });
    }
    async logout(req, res) {
        const refreshToken = req.cookies?.refresh_token;
        if (refreshToken) {
            const tokenHash = require('crypto').createHash('sha256').update(refreshToken).digest('hex');
            const user = await this.usersService.findByRefreshHash(tokenHash);
            if (user)
                await this.usersService.setRefreshTokenHash(user.userId, null);
        }
        res.clearCookie('access_token', { path: '/' });
        res.clearCookie('refresh_token', { path: '/' });
        return res.json({ status: true, message: 'Logged out' });
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)('register'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "register", null);
__decorate([
    (0, common_1.Post)('login'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, common_1.Post)('refresh'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refresh", null);
__decorate([
    (0, common_1.Post)('logout'),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
exports.AuthController = AuthController = __decorate([
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [users_service_1.UsersService, auth_service_1.AuthService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map