import { WalletService } from './wallet.service';
export declare class WalletController {
    private walletService;
    constructor(walletService: WalletService);
    recharge(body: {
        amount: number;
    }, req: any): Promise<{
        success: boolean;
        newBalance: string;
    }>;
    getBalance(req: any): Promise<{
        diamonds: number;
        coins: number;
    }>;
    getTransactions(req: any): Promise<import("./wallet.entity").WalletTransaction[]>;
    withdraw(body: {
        amount: number;
        method: string;
    }, req: any): Promise<{
        success: boolean;
        message: string;
    }>;
    grabCoins(req: any): Promise<{
        success: boolean;
        amount: number;
        message: string;
    }>;
    claimDailyReward(req: any): Promise<{
        success: boolean;
        amount: number;
        message: string;
    }>;
    purchaseVIP(body: {
        level: number;
        cost: number;
    }, req: any): Promise<{
        success: boolean;
        message: string;
    }>;
    purchaseItem(body: {
        itemName: string;
        cost: number;
    }, req: any): Promise<{
        success: boolean;
        message: string;
    }>;
}
