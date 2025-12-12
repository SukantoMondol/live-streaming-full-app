import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { MessagesService } from './messages.service';
export declare class MessagesGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private messagesService;
    server: Server;
    private userSockets;
    constructor(messagesService: MessagesService);
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleRegisterUser(client: Socket, userId: string): void;
    handleSendMessage(client: Socket, payload: {
        senderId: string;
        receiverId: string;
        content: string;
    }): Promise<void>;
    handleMessageRead(client: Socket, messageId: string): void;
}
