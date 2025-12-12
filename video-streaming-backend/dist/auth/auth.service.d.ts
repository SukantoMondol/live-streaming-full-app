import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private usersService;
    private jwtService;
    private otpStore;
    constructor(usersService: UsersService, jwtService: JwtService);
    validateUser(phone: string, pass: string): Promise<any>;
    login(user: any): Promise<{
        access_token: string;
        user: any;
    }>;
    register(authDto: {
        phone: string;
        password?: string;
        nickname?: string;
    }): Promise<{
        access_token: string;
        user: any;
    }>;
    sendOTP(phone: string): Promise<{
        message: string;
        otp?: string;
    }>;
    verifyOTP(phone: string, otp: string): Promise<any>;
    googleLogin(googleId: string, email: string, name: string): Promise<any>;
    facebookLogin(facebookId: string, email: string, name: string): Promise<any>;
}
