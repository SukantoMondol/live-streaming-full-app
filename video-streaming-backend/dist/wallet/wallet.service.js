"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const wallet_entity_1 = require("./wallet.entity");
const user_entity_1 = require("../users/user.entity");
let WalletService = class WalletService {
    constructor(transactionRepo, dataSource) {
        this.transactionRepo = transactionRepo;
        this.dataSource = dataSource;
    }
    async recharge(userId, amount) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const tx = this.transactionRepo.create({
                type: wallet_entity_1.TransactionType.RECHARGE,
                amount: amount,
                currency: 'DIAMOND',
                userId: userId
            });
            await queryRunner.manager.save(tx);
            await queryRunner.manager.increment(user_entity_1.User, { id: userId }, 'diamonds', amount);
            await queryRunner.commitTransaction();
            return { success: true, newBalance: 'fetched_after_commit' };
        }
        catch (err) {
            await queryRunner.rollbackTransaction();
            throw err;
        }
        finally {
            await queryRunner.release();
        }
    }
    async getBalance(userId) {
        const user = await this.dataSource.getRepository(user_entity_1.User).findOneBy({ id: userId });
        return { diamonds: user.diamonds, coins: user.coins };
    }
    async getTransactions(userId) {
        return this.transactionRepo.find({
            where: { userId },
            order: { createdAt: 'DESC' },
            take: 50,
        });
    }
    async withdraw(userId, amount, method) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const user = await queryRunner.manager.findOneBy(user_entity_1.User, { id: userId });
            if (user.coins < amount) {
                throw new Error('Insufficient coins');
            }
            const tx = this.transactionRepo.create({
                type: wallet_entity_1.TransactionType.WITHDRAW,
                amount: amount,
                currency: 'COIN',
                userId: userId,
            });
            await queryRunner.manager.save(tx);
            await queryRunner.manager.decrement(user_entity_1.User, { id: userId }, 'coins', amount);
            await queryRunner.commitTransaction();
            return { success: true, message: 'Withdrawal successful' };
        }
        catch (err) {
            await queryRunner.rollbackTransaction();
            throw err;
        }
        finally {
            await queryRunner.release();
        }
    }
    async grabCoins(userId) {
        const amount = Math.floor(Math.random() * 90) + 10;
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const tx = this.transactionRepo.create({
                type: wallet_entity_1.TransactionType.COIN_GRAB,
                amount: amount,
                currency: 'COIN',
                userId: userId,
            });
            await queryRunner.manager.save(tx);
            await queryRunner.manager.increment(user_entity_1.User, { id: userId }, 'coins', amount);
            await queryRunner.commitTransaction();
            return { success: true, amount, message: `You grabbed ${amount} coins!` };
        }
        catch (err) {
            await queryRunner.rollbackTransaction();
            throw err;
        }
        finally {
            await queryRunner.release();
        }
    }
    async claimDailyReward(userId) {
        const amount = 50;
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const tx = this.transactionRepo.create({
                type: wallet_entity_1.TransactionType.DAILY_REWARD,
                amount: amount,
                currency: 'COIN',
                userId: userId,
            });
            await queryRunner.manager.save(tx);
            await queryRunner.manager.increment(user_entity_1.User, { id: userId }, 'coins', amount);
            await queryRunner.commitTransaction();
            return { success: true, amount, message: `Daily reward claimed!` };
        }
        catch (err) {
            await queryRunner.rollbackTransaction();
            throw err;
        }
        finally {
            await queryRunner.release();
        }
    }
    async purchaseVIP(userId, level, cost) {
        return this.withdraw(userId, cost, 'VIP_PURCHASE');
    }
    async purchaseItem(userId, itemName, cost) {
        return this.withdraw(userId, cost, `ITEM_PURCHASE_${itemName}`);
    }
};
exports.WalletService = WalletService;
exports.WalletService = WalletService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(wallet_entity_1.WalletTransaction)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.DataSource])
], WalletService);
//# sourceMappingURL=wallet.service.js.map