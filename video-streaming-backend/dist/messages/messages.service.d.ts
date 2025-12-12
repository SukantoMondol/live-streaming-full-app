import { Repository } from 'typeorm';
import { Message } from './message.entity';
export declare class MessagesService {
    private messagesRepository;
    constructor(messagesRepository: Repository<Message>);
    sendMessage(senderId: string, receiverId: string, content: string): Promise<Message>;
    getConversation(userId1: string, userId2: string): Promise<Message[]>;
    getConversations(userId: string): Promise<any[]>;
    markAsRead(messageId: string): Promise<Message>;
    markConversationAsRead(userId: string, partnerId: string): Promise<void>;
}
