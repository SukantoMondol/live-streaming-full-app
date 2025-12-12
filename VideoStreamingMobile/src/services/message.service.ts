import api from '../config/api.config';

export interface Message {
    id: string;
    senderId: string;
    receiverId: string;
    content: string;
    isRead: boolean;
    createdAt: string;
    sender?: {
        id: string;
        nickname: string;
        avatar?: string;
    };
    receiver?: {
        id: string;
        nickname: string;
        avatar?: string;
    };
}

export interface Conversation {
    partnerId: string;
    partner: {
        id: string;
        nickname: string;
        avatar?: string;
    };
    lastMessage: Message;
    unreadCount: number;
}

export const messageService = {
    // Send a message
    async sendMessage(senderId: string, receiverId: string, content: string): Promise<Message> {
        const response = await api.post('/messages', { senderId, receiverId, content });
        return response.data;
    },

    // Get all conversations
    async getConversations(): Promise<Conversation[]> {
        const response = await api.get('/messages/conversations');
        return response.data;
    },

    // Get conversation with a specific user
    async getConversation(userId: string): Promise<Message[]> {
        const response = await api.get(`/messages/${userId}`);
        return response.data;
    },

    // Mark message as read
    async markAsRead(messageId: string): Promise<Message> {
        const response = await api.patch(`/messages/${messageId}/read`);
        return response.data;
    },

    // Mark entire conversation as read
    async markConversationAsRead(partnerId: string): Promise<void> {
        await api.patch(`/messages/conversation/${partnerId}/read`);
    },
};

export default messageService;
