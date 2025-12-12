import { GiftsService } from './gifts.service';
import { Gift, GiftTransaction } from './gift.entity';
export declare class GiftsController {
    private readonly giftsService;
    constructor(giftsService: GiftsService);
    getAllGifts(): Promise<Gift[]>;
    sendGift(body: {
        senderId: string;
        receiverId: string;
        giftId: string;
        quantity?: number;
    }): Promise<GiftTransaction>;
    getGiftHistory(req: any): Promise<GiftTransaction[]>;
}
