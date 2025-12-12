import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Gift, GiftTransaction } from './gift.entity';
import { UsersService } from '../users/users.service';
import { WalletService } from '../wallet/wallet.service';

@Injectable()
export class GiftsService {
    constructor(
        @InjectRepository(Gift)
        private giftsRepository: Repository<Gift>,
        @InjectRepository(GiftTransaction)
        private giftTransactionsRepository: Repository<GiftTransaction>,
        private usersService: UsersService,
        private walletService: WalletService,
    ) { }

    async getAllGifts(): Promise<Gift[]> {
        return this.giftsRepository.find({
            order: { category: 'ASC', price: 'ASC' },
        });
    }

    async sendGift(senderId: string, receiverId: string, giftId: string, quantity: number = 1): Promise<GiftTransaction> {
        const gift = await this.giftsRepository.findOne({ where: { id: giftId } });
        if (!gift) {
            throw new BadRequestException('Gift not found');
        }

        const sender = await this.usersService.findOne(senderId);
        const totalPrice = gift.price * quantity;

        if (sender.diamonds < totalPrice) {
            throw new BadRequestException('Insufficient diamonds');
        }

        // Deduct diamonds from sender
        sender.diamonds -= totalPrice;
        await this.usersService.update(senderId, { diamonds: sender.diamonds });

        // Add coins to receiver (conversion rate: 1 diamond = 0.5 coins)
        const receiver = await this.usersService.findOne(receiverId);
        const coinsToAdd = Math.floor(totalPrice * 0.5);
        receiver.coins += coinsToAdd;
        await this.usersService.update(receiverId, { coins: receiver.coins });

        // Create transaction record
        const transaction = this.giftTransactionsRepository.create({
            giftId,
            senderId,
            receiverId,
            quantity,
            totalPrice,
        });

        return this.giftTransactionsRepository.save(transaction);
    }

    async getGiftHistory(userId: string): Promise<GiftTransaction[]> {
        return this.giftTransactionsRepository.find({
            where: [
                { senderId: userId },
                { receiverId: userId },
            ],
            order: { createdAt: 'DESC' },
            take: 50,
        });
    }

    async seedGifts(): Promise<void> {
        const existingGifts = await this.giftsRepository.count();
        if (existingGifts > 0) return;

        const gifts = [
            { name: 'Rose', image: 'rose.png', price: 10, category: 'Flowers' },
            { name: 'Heart', image: 'heart.png', price: 50, category: 'Love' },
            { name: 'Diamond Ring', image: 'ring.png', price: 500, category: 'Luxury' },
            { name: 'Crown', image: 'crown.png', price: 1000, category: 'Luxury' },
            { name: 'Cake', image: 'cake.png', price: 100, category: 'Food' },
        ];

        await this.giftsRepository.save(gifts);
    }
}
