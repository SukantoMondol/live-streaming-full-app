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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const users_service_1 = require("../users/users.service");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcrypt");
let AuthService = class AuthService {
    constructor(usersService, jwtService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
        this.otpStore = new Map();
    }
    async validateUser(phone, pass) {
        const user = await this.usersService.findByPhone(phone);
        if (user && user.password) {
            const isMatch = await bcrypt.compare(pass, user.password);
            if (isMatch) {
                const { password, ...result } = user;
                return result;
            }
        }
        return null;
    }
    async login(user) {
        const payload = { phone: user.phone, sub: user.id };
        return {
            access_token: this.jwtService.sign(payload),
            user: user,
        };
    }
    async register(authDto) {
        const existing = await this.usersService.findByPhone(authDto.phone);
        if (existing) {
            throw new common_1.ConflictException('User already exists');
        }
        const hashedPassword = await bcrypt.hash(authDto.password || '123456', 10);
        const newUser = await this.usersService.create({
            phone: authDto.phone,
            password: hashedPassword,
            nickname: authDto.nickname || `User_${authDto.phone.slice(-4)}`
        });
        return this.login(newUser);
    }
    async sendOTP(phone) {
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        this.otpStore.set(phone, {
            otp,
            expiresAt: Date.now() + 5 * 60 * 1000,
        });
        console.log(`OTP for ${phone}: ${otp}`);
        return { message: 'OTP sent successfully', otp };
    }
    async verifyOTP(phone, otp) {
        const stored = this.otpStore.get(phone);
        if (!stored) {
            throw new common_1.BadRequestException('OTP not found or expired');
        }
        if (Date.now() > stored.expiresAt) {
            this.otpStore.delete(phone);
            throw new common_1.BadRequestException('OTP expired');
        }
        if (stored.otp !== otp) {
            throw new common_1.BadRequestException('Invalid OTP');
        }
        this.otpStore.delete(phone);
        let user = await this.usersService.findByPhone(phone);
        if (!user) {
            user = await this.usersService.create({
                phone,
                nickname: `User_${phone.slice(-4)}`,
            });
        }
        return this.login(user);
    }
    async googleLogin(googleId, email, name) {
        let user = await this.usersService.findOne(googleId);
        if (!user) {
            user = await this.usersService.create({
                googleId,
                email,
                nickname: name || `User_${googleId.slice(-4)}`,
            });
        }
        return this.login(user);
    }
    async facebookLogin(facebookId, email, name) {
        let user = await this.usersService.findOne(facebookId);
        if (!user) {
            user = await this.usersService.create({
                facebookId,
                email,
                nickname: name || `User_${facebookId.slice(-4)}`,
            });
        }
        return this.login(user);
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map