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
exports.MessagesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const message_entity_1 = require("./message.entity");
let MessagesService = class MessagesService {
    constructor(messagesRepository) {
        this.messagesRepository = messagesRepository;
    }
    async sendMessage(senderId, receiverId, content) {
        const message = this.messagesRepository.create({
            senderId,
            receiverId,
            content,
        });
        return this.messagesRepository.save(message);
    }
    async getConversation(userId1, userId2) {
        return this.messagesRepository.find({
            where: [
                { senderId: userId1, receiverId: userId2 },
                { senderId: userId2, receiverId: userId1 },
            ],
            relations: ['sender', 'receiver'],
            order: { createdAt: 'ASC' },
        });
    }
    async getConversations(userId) {
        const messages = await this.messagesRepository
            .createQueryBuilder('message')
            .leftJoinAndSelect('message.sender', 'sender')
            .leftJoinAndSelect('message.receiver', 'receiver')
            .where('message.senderId = :userId OR message.receiverId = :userId', { userId })
            .orderBy('message.createdAt', 'DESC')
            .getMany();
        const conversationsMap = new Map();
        messages.forEach(msg => {
            const partnerId = msg.senderId === userId ? msg.receiverId : msg.senderId;
            if (!conversationsMap.has(partnerId)) {
                conversationsMap.set(partnerId, {
                    partnerId,
                    partner: msg.senderId === userId ? msg.receiver : msg.sender,
                    lastMessage: msg,
                    unreadCount: 0,
                });
            }
            if (!msg.isRead && msg.receiverId === userId) {
                conversationsMap.get(partnerId).unreadCount++;
            }
        });
        return Array.from(conversationsMap.values());
    }
    async markAsRead(messageId) {
        const message = await this.messagesRepository.findOne({ where: { id: messageId } });
        if (message) {
            message.isRead = true;
            return this.messagesRepository.save(message);
        }
        return message;
    }
    async markConversationAsRead(userId, partnerId) {
        await this.messagesRepository
            .createQueryBuilder()
            .update(message_entity_1.Message)
            .set({ isRead: true })
            .where('receiverId = :userId AND senderId = :partnerId', { userId, partnerId })
            .execute();
    }
};
exports.MessagesService = MessagesService;
exports.MessagesService = MessagesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(message_entity_1.Message)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], MessagesService);
//# sourceMappingURL=messages.service.js.map