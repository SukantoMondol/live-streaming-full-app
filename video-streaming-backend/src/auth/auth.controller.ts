import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('login')
    @HttpCode(HttpStatus.OK)
    async login(@Body() signInDto: Record<string, any>) {
        const user = await this.authService.validateUser(signInDto.phone, signInDto.password);
        if (!user) {
            throw new Error('Invalid credentials');
        }
        return this.authService.login(user);
    }

    @Post('register')
    async register(@Body() signUpDto: Record<string, any>) {
        return this.authService.register(signUpDto as any);
    }

    @Post('send-otp')
    async sendOTP(@Body() body: { phone: string }) {
        return this.authService.sendOTP(body.phone);
    }

    @Post('verify-otp')
    async verifyOTP(@Body() body: { phone: string; otp: string }) {
        return this.authService.verifyOTP(body.phone, body.otp);
    }

    @Post('google')
    async googleLogin(@Body() body: { googleId: string; email: string; name: string }) {
        return this.authService.googleLogin(body.googleId, body.email, body.name);
    }

    @Post('facebook')
    async facebookLogin(@Body() body: { facebookId: string; email: string; name: string }) {
        return this.authService.facebookLogin(body.facebookId, body.email, body.name);
    }
}
