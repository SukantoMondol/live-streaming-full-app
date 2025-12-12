import { Injectable, UnauthorizedException, ConflictException, BadRequestException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.entity';

@Injectable()
export class AuthService {
    private otpStore = new Map<string, { otp: string; expiresAt: number }>();

    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) { }

    async validateUser(phone: string, pass: string): Promise<any> {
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

    async login(user: any) {
        const payload = { phone: user.phone, sub: user.id };
        return {
            access_token: this.jwtService.sign(payload),
            user: user,
        };
    }

    async register(authDto: { phone: string; password?: string; nickname?: string }) {
        // 1. Check if exists
        const existing = await this.usersService.findByPhone(authDto.phone);
        if (existing) {
            throw new ConflictException('User already exists');
        }

        // 2. Hash password
        const hashedPassword = await bcrypt.hash(authDto.password || '123456', 10);

        // 3. Create user
        const newUser = await this.usersService.create({
            phone: authDto.phone,
            password: hashedPassword,
            nickname: authDto.nickname || `User_${authDto.phone.slice(-4)}`
        });

        // 4. Return token immediately
        return this.login(newUser);
    }

    async sendOTP(phone: string): Promise<{ message: string; otp?: string }> {
        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Store OTP with 5-minute expiration
        this.otpStore.set(phone, {
            otp,
            expiresAt: Date.now() + 5 * 60 * 1000,
        });

        // In production, send OTP via SMS service
        console.log(`OTP for ${phone}: ${otp}`);

        // Return OTP in development (remove in production)
        return { message: 'OTP sent successfully', otp };
    }

    async verifyOTP(phone: string, otp: string): Promise<any> {
        const stored = this.otpStore.get(phone);

        if (!stored) {
            throw new BadRequestException('OTP not found or expired');
        }

        if (Date.now() > stored.expiresAt) {
            this.otpStore.delete(phone);
            throw new BadRequestException('OTP expired');
        }

        if (stored.otp !== otp) {
            throw new BadRequestException('Invalid OTP');
        }

        // OTP verified, remove from store
        this.otpStore.delete(phone);

        // Check if user exists
        let user = await this.usersService.findByPhone(phone);

        if (!user) {
            // Create new user
            user = await this.usersService.create({
                phone,
                nickname: `User_${phone.slice(-4)}`,
            });
        }

        return this.login(user);
    }

    async googleLogin(googleId: string, email: string, name: string): Promise<any> {
        // Check if user exists with this Google ID
        let user = await this.usersService.findOne(googleId);

        if (!user) {
            // Create new user
            user = await this.usersService.create({
                googleId,
                email,
                nickname: name || `User_${googleId.slice(-4)}`,
            });
        }

        return this.login(user);
    }

    async facebookLogin(facebookId: string, email: string, name: string): Promise<any> {
        // Check if user exists with this Facebook ID
        let user = await this.usersService.findOne(facebookId);

        if (!user) {
            // Create new user
            user = await this.usersService.create({
                facebookId,
                email,
                nickname: name || `User_${facebookId.slice(-4)}`,
            });
        }

        return this.login(user);
    }
}
