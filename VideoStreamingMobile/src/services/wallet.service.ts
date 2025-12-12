import api from '../config/api.config';

export interface WalletTransaction {
    id: string;
    userId: string;
    type: 'RECHARGE' | 'GIFT_SENT' | 'GIFT_RECEIVED' | 'WITHDRAWAL' | 'REWARD';
    amount: number;
    currency: 'DIAMONDS' | 'COINS';
    description?: string;
    createdAt: string;
}

export const walletService = {
    // Get wallet transactions
    async getTransactions(): Promise<WalletTransaction[]> {
        const response = await api.get('/wallet/transactions');
        return response.data;
    },

    // Recharge diamonds
    async rechargeDiamonds(userId: string, amount: number, paymentMethod: string): Promise<any> {
        const response = await api.post('/wallet/recharge', {
            userId,
            amount,
            paymentMethod,
        });
        return response.data;
    },

    // Get wallet balance
    async getBalance(userId: string): Promise<{ diamonds: number; coins: number }> {
        const response = await api.get('/wallet/balance');
        return response.data;
    },

    // Withdraw coins
    async withdrawCoins(userId: string, amount: number, method: string): Promise<any> {
        const response = await api.post('/wallet/withdraw', {
            userId,
            amount,
            method,
        });
        return response.data;
    },
    // Purchase VIP
    async purchaseVIP(level: number, cost: number): Promise<{ success: boolean; message: string }> {
        const response = await api.post('/wallet/purchase-vip', {
            level,
            cost
        });
        return response.data;
    },
    // Purchase Item
    async purchaseItem(itemName: string, cost: number): Promise<{ success: boolean; message: string }> {
        const response = await api.post('/wallet/purchase-item', {
            itemName,
            cost
        });
        return response.data;
    },

    // Grab Coins
    async grabCoins(): Promise<{ success: boolean; message: string }> {
        const response = await api.post('/wallet/grab-coins');
        return response.data;
    }
};

export default walletService;
