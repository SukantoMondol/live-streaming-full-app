import { MessagesService } from './messages.service';
import { Message } from './message.entity';
export declare class MessagesController {
    private readonly messagesService;
    constructor(messagesService: MessagesService);
    sendMessage(body: {
        senderId: string;
        receiverId: string;
        content: string;
    }): Promise<Message>;
    getConversations(req: any): Promise<any[]>;
    getConversation(partnerId: string, req: any): Promise<Message[]>;
    markAsRead(id: string): Promise<Message>;
    markConversationAsRead(partnerId: string, req: any): Promise<void>;
}
