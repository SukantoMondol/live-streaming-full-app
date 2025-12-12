import { Repository } from 'typeorm';
import { Gift, GiftTransaction } from './gift.entity';
import { UsersService } from '../users/users.service';
import { WalletService } from '../wallet/wallet.service';
export declare class GiftsService {
    private giftsRepository;
    private giftTransactionsRepository;
    private usersService;
    private walletService;
    constructor(giftsRepository: Repository<Gift>, giftTransactionsRepository: Repository<GiftTransaction>, usersService: UsersService, walletService: WalletService);
    getAllGifts(): Promise<Gift[]>;
    sendGift(senderId: string, receiverId: string, giftId: string, quantity?: number): Promise<GiftTransaction>;
    getGiftHistory(userId: string): Promise<GiftTransaction[]>;
    seedGifts(): Promise<void>;
}
