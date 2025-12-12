import api from '../config/api.config';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
    id: string;
    phone?: string;
    email?: string;
    nickname: string;
    avatar?: string;
    diamonds: number;
    coins: number;
    age?: number;
    gender?: 'male' | 'female' | 'other';
    bio?: string;
    birthday?: string;
    country?: string;
    level?: number;
    xp?: number;
    vipLevel?: number;
    vipExpiry?: string;
}

export interface AuthResponse {
    access_token: string;
    user: User;
}

export const authService = {
    // Login with phone and password
    async login(phone: string, password: string): Promise<AuthResponse> {
        const response = await api.post('/auth/login', { phone, password });
        await AsyncStorage.setItem('auth_token', response.data.access_token);
        await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
        return response.data;
    },

    // Register new user
    async register(phone: string, password: string, nickname?: string): Promise<AuthResponse> {
        const response = await api.post('/auth/register', { phone, password, nickname });
        await AsyncStorage.setItem('auth_token', response.data.access_token);
        await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
        return response.data;
    },

    // Send OTP to phone number
    async sendOTP(phone: string): Promise<{ message: string; otp?: string }> {
        const response = await api.post('/auth/send-otp', { phone });
        return response.data;
    },

    // Verify OTP
    async verifyOTP(phone: string, otp: string): Promise<AuthResponse> {
        const response = await api.post('/auth/verify-otp', { phone, otp });
        await AsyncStorage.setItem('auth_token', response.data.access_token);
        await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
        return response.data;
    },

    // Google Login (simulated)
    async googleLogin(googleId: string, email: string, name: string): Promise<AuthResponse> {
        const response = await api.post('/auth/google', { googleId, email, name });
        await AsyncStorage.setItem('auth_token', response.data.access_token);
        await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
        return response.data;
    },

    // Facebook Login (simulated)
    async facebookLogin(facebookId: string, email: string, name: string): Promise<AuthResponse> {
        const response = await api.post('/auth/facebook', { facebookId, email, name });
        await AsyncStorage.setItem('auth_token', response.data.access_token);
        await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
        return response.data;
    },

    // Logout
    async logout(): Promise<void> {
        await AsyncStorage.removeItem('auth_token');
        await AsyncStorage.removeItem('user');
    },

    // Get current user from storage
    async getCurrentUser(): Promise<any | null> {
        const userStr = await AsyncStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    },

    // Check if user is authenticated
    async isAuthenticated(): Promise<boolean> {
        const token = await AsyncStorage.getItem('auth_token');
        return !!token;
    },
};

export default authService;
