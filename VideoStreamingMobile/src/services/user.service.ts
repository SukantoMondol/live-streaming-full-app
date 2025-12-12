import api from '../config/api.config';

export interface User {
    id: string;
    phone?: string;
    email?: string;
    nickname: string;
    avatar?: string;
    bio?: string;
    level: number;
    xp: number;
    diamonds: number;
    coins: number;
    isActive: boolean;
    // Profile fields
    age?: number;
    gender?: 'male' | 'female' | 'other';
    birthday?: string;
    country?: string;
    // VIP fields
    vipLevel?: number;
    vipExpiry?: string;
    // Privacy settings
    hideLocation?: boolean;
    hideOnline?: boolean;
}

export const userService = {
    // Get user by ID
    async getUser(userId: string): Promise<User> {
        const response = await api.get(`/users/${userId}`);
        return response.data;
    },

    // Get all users
    async getAllUsers(): Promise<User[]> {
        const response = await api.get('/users');
        return response.data;
    },

    // Update user profile
    async updateProfile(userId: string, data: Partial<User>): Promise<User> {
        const response = await api.patch(`/users/${userId}`, data);
        return response.data;
    },

    // Submit feedback
    async submitFeedback(content: string): Promise<void> {
        await api.post('/support/feedback', { content });
    },

    // Get blocked users
    async getBlockedUsers(): Promise<User[]> {
        const response = await api.get('/users/blocked');
        return response.data || [];
    },

    // Unblock user
    async unblockUser(userId: string): Promise<void> {
        await api.delete(`/users/blocked/${userId}`);
    }
};

export default userService;
