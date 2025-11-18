"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const bcrypt = __importStar(require("bcrypt"));
const users_entity_1 = require("./users.entity");
const registration_resp_model_1 = require("../models/registration.resp.model");
let UsersService = class UsersService {
    userRepository;
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async registrationValidations(reqPayload) {
        if (!reqPayload.email)
            return 'Email cannot be empty';
        const emailRule = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRule.test(reqPayload.email.toLowerCase()))
            return 'Invalid email format';
        if (reqPayload.password !== reqPayload.confirmPassword)
            return 'Confirm password must match password';
        const existingUser = await this.userRepository.findOne({ where: { email: reqPayload.email } });
        if (existingUser)
            return 'User already exists';
        return '';
    }
    async getPasswordHash(password) {
        return await bcrypt.hash(password, 10);
    }
    async userRegistration(reqPayload) {
        const result = new registration_resp_model_1.RegistrationRespModel();
        const errorMessage = await this.registrationValidations(reqPayload);
        if (errorMessage) {
            result.status = false;
            result.message = errorMessage;
            return result;
        }
        const newUser = new users_entity_1.User();
        newUser.firstName = reqPayload.firstName;
        newUser.lastName = reqPayload.lastName;
        newUser.email = reqPayload.email;
        newUser.password = await this.getPasswordHash(reqPayload.password);
        const savedUser = await this.userRepository.save(newUser);
        result.status = true;
        result.message = 'Account created successfully!';
        result.data = {
            userId: savedUser.userId,
            firstName: savedUser.firstName,
            lastName: savedUser.lastName,
            email: savedUser.email,
        };
        return result;
    }
    async userLogin(reqPayload) {
        const result = new registration_resp_model_1.RegistrationRespModel();
        const user = await this.userRepository.findOne({ where: { email: reqPayload.email } });
        if (!user) {
            result.status = false;
            result.message = 'User not found';
            return result;
        }
        const match = await bcrypt.compare(reqPayload.password, user.password);
        if (!match) {
            result.status = false;
            result.message = 'Incorrect password';
            return result;
        }
        result.status = true;
        result.message = 'Login successful';
        result.data = {
            userId: user.userId,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
        };
        return result;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(users_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UsersService);
//# sourceMappingURL=users.service.js.map