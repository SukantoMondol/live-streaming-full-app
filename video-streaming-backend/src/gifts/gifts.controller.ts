import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { GiftsService } from './gifts.service';
import { Gift, GiftTransaction } from './gift.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('gifts')
export class GiftsController {
    constructor(private readonly giftsService: GiftsService) { }

    @Get()
    async getAllGifts(): Promise<Gift[]> {
        return this.giftsService.getAllGifts();
    }

    @Post('send')
    @UseGuards(JwtAuthGuard)
    async sendGift(
        @Body() body: { senderId: string; receiverId: string; giftId: string; quantity?: number }
    ): Promise<GiftTransaction> {
        return this.giftsService.sendGift(body.senderId, body.receiverId, body.giftId, body.quantity);
    }

    @Get('history')
    @UseGuards(JwtAuthGuard)
    async getGiftHistory(@Req() req: any): Promise<GiftTransaction[]> {
        return this.giftsService.getGiftHistory(req.user.userId);
    }
}
