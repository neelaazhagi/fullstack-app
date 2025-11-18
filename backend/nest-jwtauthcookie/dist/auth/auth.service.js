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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const crypto_1 = __importDefault(require("crypto"));
const jwt_util_1 = require("./jwt.util");
const users_service_1 = require("../users/users.service");
let AuthService = class AuthService {
    usersService;
    constructor(usersService) {
        this.usersService = usersService;
    }
    ACCESS_SECRET = process.env.ACCESS_SECRET || 'ACCESS_SECRET_IdeallyFromEnv';
    REFRESH_SECRET = process.env.REFRESH_SECRET || 'REFRESH_SECRET_IdeallyFromEnv';
    createAccessToken(user) {
        return (0, jwt_util_1.signPayload)({ sub: user.userId, email: user.email }, this.ACCESS_SECRET, 60 * 15);
    }
    createRefreshToken() {
        return crypto_1.default.randomBytes(64).toString('hex');
    }
    verifyAccessToken(token) {
        return (0, jwt_util_1.verifyToken)(token, this.ACCESS_SECRET);
    }
    async rotateRefreshToken(userId) {
        const newToken = this.createRefreshToken();
        await this.usersService.setRefreshTokenHash(userId, newToken);
        return newToken;
    }
    async useRefreshToken(userId, token) {
        const ok = await this.usersService.verifyRefreshToken(userId, token);
        if (!ok)
            return null;
        const newToken = await this.rotateRefreshToken(userId);
        return newToken;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], AuthService);
//# sourceMappingURL=auth.service.js.map