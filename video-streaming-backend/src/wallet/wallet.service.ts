import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { WalletTransaction, TransactionType } from './wallet.entity';
import { User } from '../users/user.entity';

@Injectable()
export class WalletService {
    constructor(
        @InjectRepository(WalletTransaction)
        private transactionRepo: Repository<WalletTransaction>,
        private dataSource: DataSource,
    ) { }

    async recharge(userId: string, amount: number) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            // 1. Create Transaction Record
            const tx = this.transactionRepo.create({
                type: TransactionType.RECHARGE,
                amount: amount,
                currency: 'DIAMOND',
                userId: userId
            });
            await queryRunner.manager.save(tx);

            // 2. Update User Balance (Atomic Increment)
            await queryRunner.manager.increment(User, { id: userId }, 'diamonds', amount);

            await queryRunner.commitTransaction();
            return { success: true, newBalance: 'fetched_after_commit' }; // In real app fetch fresh
        } catch (err) {
            await queryRunner.rollbackTransaction();
            throw err;
        } finally {
            await queryRunner.release();
        }
    }

    async getBalance(userId: string) {
        const user = await this.dataSource.getRepository(User).findOneBy({ id: userId });
        return { diamonds: user.diamonds, coins: user.coins };
    }

    async getTransactions(userId: string): Promise<WalletTransaction[]> {
        return this.transactionRepo.find({
            where: { userId },
            order: { createdAt: 'DESC' },
            take: 50,
        });
    }

    async withdraw(userId: string, amount: number, method: string) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            // Check balance
            const user = await queryRunner.manager.findOneBy(User, { id: userId });
            if (user.coins < amount) {
                throw new Error('Insufficient coins');
            }

            // Create transaction
            const tx = this.transactionRepo.create({
                type: TransactionType.WITHDRAW,
                amount: amount,
                currency: 'COIN',
                userId: userId,
            });
            await queryRunner.manager.save(tx);

            // Deduct coins
            await queryRunner.manager.decrement(User, { id: userId }, 'coins', amount);

            await queryRunner.commitTransaction();
            return { success: true, message: 'Withdrawal successful' };
        } catch (err) {
            await queryRunner.rollbackTransaction();
            throw err;
        } finally {
            await queryRunner.release();
        }
    }

    async grabCoins(userId: string) {
        // Simple logic: Give random coins between 10-100
        const amount = Math.floor(Math.random() * 90) + 10;

        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            const tx = this.transactionRepo.create({
                type: TransactionType.COIN_GRAB,
                amount: amount,
                currency: 'COIN',
                userId: userId,
            });
            await queryRunner.manager.save(tx);
            await queryRunner.manager.increment(User, { id: userId }, 'coins', amount);

            await queryRunner.commitTransaction();
            return { success: true, amount, message: `You grabbed ${amount} coins!` };
        } catch (err) {
            await queryRunner.rollbackTransaction();
            throw err;
        } finally {
            await queryRunner.release();
        }
    }

    async claimDailyReward(userId: string) {
        // Simple logic: Give fixed 50 coins
        const amount = 50;

        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
            // In a real app, check if already claimed today

            const tx = this.transactionRepo.create({
                type: TransactionType.DAILY_REWARD,
                amount: amount,
                currency: 'COIN',
                userId: userId,
            });
            await queryRunner.manager.save(tx);
            await queryRunner.manager.increment(User, { id: userId }, 'coins', amount);

            await queryRunner.commitTransaction();
            return { success: true, amount, message: `Daily reward claimed!` };
        } catch (err) {
            await queryRunner.rollbackTransaction();
            throw err;
        } finally {
            await queryRunner.release();
        }
    }
    async purchaseVIP(userId: string, level: number, cost: number) {
        // Logic: specific implementation for VIP purchase
        return this.withdraw(userId, cost, 'VIP_PURCHASE');
    }

    async purchaseItem(userId: string, itemName: string, cost: number) {
        // Logic: specific implementation for Item purchase
        return this.withdraw(userId, cost, `ITEM_PURCHASE_${itemName}`);
    }
}
