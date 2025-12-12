import { AuthService } from './auth.service';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(signInDto: Record<string, any>): Promise<{
        access_token: string;
        user: any;
    }>;
    register(signUpDto: Record<string, any>): Promise<{
        access_token: string;
        user: any;
    }>;
    sendOTP(body: {
        phone: string;
    }): Promise<{
        message: string;
        otp?: string;
    }>;
    verifyOTP(body: {
        phone: string;
        otp: string;
    }): Promise<any>;
    googleLogin(body: {
        googleId: string;
        email: string;
        name: string;
    }): Promise<any>;
    facebookLogin(body: {
        facebookId: string;
        email: string;
        name: string;
    }): Promise<any>;
}
