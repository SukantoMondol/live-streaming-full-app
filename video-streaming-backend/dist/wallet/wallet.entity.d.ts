import { User } from '../users/user.entity';
export declare enum TransactionType {
    RECHARGE = "RECHARGE",
    GIFT_SENT = "GIFT_SENT",
    GIFT_RECEIVED = "GIFT_RECEIVED",
    EXCHANGE = "EXCHANGE",
    WITHDRAW = "WITHDRAW",
    DAILY_REWARD = "DAILY_REWARD",
    COIN_GRAB = "COIN_GRAB"
}
export declare class WalletTransaction {
    id: string;
    type: TransactionType;
    amount: number;
    currency: 'DIAMOND' | 'COIN';
    userId: string;
    user: User;
    relatedUserId: string;
    createdAt: Date;
}
