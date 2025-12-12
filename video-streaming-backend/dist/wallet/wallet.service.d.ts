import { Repository, DataSource } from 'typeorm';
import { WalletTransaction } from './wallet.entity';
export declare class WalletService {
    private transactionRepo;
    private dataSource;
    constructor(transactionRepo: Repository<WalletTransaction>, dataSource: DataSource);
    recharge(userId: string, amount: number): Promise<{
        success: boolean;
        newBalance: string;
    }>;
    getBalance(userId: string): Promise<{
        diamonds: number;
        coins: number;
    }>;
    getTransactions(userId: string): Promise<WalletTransaction[]>;
    withdraw(userId: string, amount: number, method: string): Promise<{
        success: boolean;
        message: string;
    }>;
    grabCoins(userId: string): Promise<{
        success: boolean;
        amount: number;
        message: string;
    }>;
    claimDailyReward(userId: string): Promise<{
        success: boolean;
        amount: number;
        message: string;
    }>;
    purchaseVIP(userId: string, level: number, cost: number): Promise<{
        success: boolean;
        message: string;
    }>;
    purchaseItem(userId: string, itemName: string, cost: number): Promise<{
        success: boolean;
        message: string;
    }>;
}
