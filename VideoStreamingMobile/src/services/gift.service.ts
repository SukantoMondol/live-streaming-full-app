import api from '../config/api.config';

export interface Gift {
    id: string;
    name: string;
    image: string;
    price: number;
    category?: string;
}

export interface GiftTransaction {
    id: string;
    giftId: string;
    senderId: string;
    receiverId: string;
    quantity: number;
    totalPrice: number;
    createdAt: string;
}

export const giftService = {
    // Get all available gifts
    async getAllGifts(): Promise<Gift[]> {
        const response = await api.get('/gifts');
        return response.data;
    },

    // Send a gift
    async sendGift(senderId: string, receiverId: string, giftId: string, quantity: number = 1): Promise<GiftTransaction> {
        const response = await api.post('/gifts/send', { senderId, receiverId, giftId, quantity });
        return response.data;
    },

    // Get gift history
    async getGiftHistory(): Promise<GiftTransaction[]> {
        const response = await api.get('/gifts/history');
        return response.data;
    },
};

export default giftService;
