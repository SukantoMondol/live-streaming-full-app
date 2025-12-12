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
exports.GiftsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const gift_entity_1 = require("./gift.entity");
const users_service_1 = require("../users/users.service");
const wallet_service_1 = require("../wallet/wallet.service");
let GiftsService = class GiftsService {
    constructor(giftsRepository, giftTransactionsRepository, usersService, walletService) {
        this.giftsRepository = giftsRepository;
        this.giftTransactionsRepository = giftTransactionsRepository;
        this.usersService = usersService;
        this.walletService = walletService;
    }
    async getAllGifts() {
        return this.giftsRepository.find({
            order: { category: 'ASC', price: 'ASC' },
        });
    }
    async sendGift(senderId, receiverId, giftId, quantity = 1) {
        const gift = await this.giftsRepository.findOne({ where: { id: giftId } });
        if (!gift) {
            throw new common_1.BadRequestException('Gift not found');
        }
        const sender = await this.usersService.findOne(senderId);
        const totalPrice = gift.price * quantity;
        if (sender.diamonds < totalPrice) {
            throw new common_1.BadRequestException('Insufficient diamonds');
        }
        sender.diamonds -= totalPrice;
        await this.usersService.update(senderId, { diamonds: sender.diamonds });
        const receiver = await this.usersService.findOne(receiverId);
        const coinsToAdd = Math.floor(totalPrice * 0.5);
        receiver.coins += coinsToAdd;
        await this.usersService.update(receiverId, { coins: receiver.coins });
        const transaction = this.giftTransactionsRepository.create({
            giftId,
            senderId,
            receiverId,
            quantity,
            totalPrice,
        });
        return this.giftTransactionsRepository.save(transaction);
    }
    async getGiftHistory(userId) {
        return this.giftTransactionsRepository.find({
            where: [
                { senderId: userId },
                { receiverId: userId },
            ],
            order: { createdAt: 'DESC' },
            take: 50,
        });
    }
    async seedGifts() {
        const existingGifts = await this.giftsRepository.count();
        if (existingGifts > 0)
            return;
        const gifts = [
            { name: 'Rose', image: 'rose.png', price: 10, category: 'Flowers' },
            { name: 'Heart', image: 'heart.png', price: 50, category: 'Love' },
            { name: 'Diamond Ring', image: 'ring.png', price: 500, category: 'Luxury' },
            { name: 'Crown', image: 'crown.png', price: 1000, category: 'Luxury' },
            { name: 'Cake', image: 'cake.png', price: 100, category: 'Food' },
        ];
        await this.giftsRepository.save(gifts);
    }
};
exports.GiftsService = GiftsService;
exports.GiftsService = GiftsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(gift_entity_1.Gift)),
    __param(1, (0, typeorm_1.InjectRepository)(gift_entity_1.GiftTransaction)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        users_service_1.UsersService,
        wallet_service_1.WalletService])
], GiftsService);
//# sourceMappingURL=gifts.service.js.map