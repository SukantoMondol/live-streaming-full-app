import { Controller, Post, Get, Body, Param, UseGuards, Req } from '@nestjs/common';
import { WalletService } from './wallet.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('wallet')
@UseGuards(AuthGuard('jwt'))
export class WalletController {
    constructor(private walletService: WalletService) { }

    @Post('recharge')
    async recharge(@Body() body: { amount: number }, @Req() req) {
        return this.walletService.recharge(req.user.userId, body.amount);
    }

    @Get('balance')
    async getBalance(@Req() req) {
        return this.walletService.getBalance(req.user.userId);
    }

    @Get('transactions')
    async getTransactions(@Req() req) {
        return this.walletService.getTransactions(req.user.userId);
    }

    @Post('withdraw')
    async withdraw(@Body() body: { amount: number; method: string }, @Req() req) {
        return this.walletService.withdraw(req.user.userId, body.amount, body.method);
    }

    @Post('grab')
    async grabCoins(@Req() req) {
        return this.walletService.grabCoins(req.user.userId);
    }

    @Post('daily-reward')
    async claimDailyReward(@Req() req) {
        return this.walletService.claimDailyReward(req.user.userId);
    }

    @Post('purchase-vip')
    async purchaseVIP(@Body() body: { level: number; cost: number }, @Req() req) {
        return this.walletService.purchaseVIP(req.user.userId, body.level, body.cost);
    }

    @Post('purchase-item')
    async purchaseItem(@Body() body: { itemName: string; cost: number }, @Req() req) {
        return this.walletService.purchaseItem(req.user.userId, body.itemName, body.cost);
    }
}
