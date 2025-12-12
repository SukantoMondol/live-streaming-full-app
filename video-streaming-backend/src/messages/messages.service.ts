import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Message } from './message.entity';

@Injectable()
export class MessagesService {
    constructor(
        @InjectRepository(Message)
        private messagesRepository: Repository<Message>,
    ) { }

    async sendMessage(senderId: string, receiverId: string, content: string): Promise<Message> {
        const message = this.messagesRepository.create({
            senderId,
            receiverId,
            content,
        });
        return this.messagesRepository.save(message);
    }

    async getConversation(userId1: string, userId2: string): Promise<Message[]> {
        return this.messagesRepository.find({
            where: [
                { senderId: userId1, receiverId: userId2 },
                { senderId: userId2, receiverId: userId1 },
            ],
            relations: ['sender', 'receiver'],
            order: { createdAt: 'ASC' },
        });
    }

    async getConversations(userId: string): Promise<any[]> {
        const messages = await this.messagesRepository
            .createQueryBuilder('message')
            .leftJoinAndSelect('message.sender', 'sender')
            .leftJoinAndSelect('message.receiver', 'receiver')
            .where('message.senderId = :userId OR message.receiverId = :userId', { userId })
            .orderBy('message.createdAt', 'DESC')
            .getMany();

        // Group by conversation partner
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

    async markAsRead(messageId: string): Promise<Message> {
        const message = await this.messagesRepository.findOne({ where: { id: messageId } });
        if (message) {
            message.isRead = true;
            return this.messagesRepository.save(message);
        }
        return message;
    }

    async markConversationAsRead(userId: string, partnerId: string): Promise<void> {
        await this.messagesRepository
            .createQueryBuilder()
            .update(Message)
            .set({ isRead: true })
            .where('receiverId = :userId AND senderId = :partnerId', { userId, partnerId })
            .execute();
    }
}
