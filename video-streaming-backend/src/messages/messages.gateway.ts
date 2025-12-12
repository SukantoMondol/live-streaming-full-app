import {
    WebSocketGateway,
    WebSocketServer,
    SubscribeMessage,
    OnGatewayConnection,
    OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { MessagesService } from './messages.service';

@WebSocketGateway({ cors: true })
export class MessagesGateway implements OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer()
    server: Server;

    private userSockets = new Map<string, string>(); // userId -> socketId

    constructor(private messagesService: MessagesService) { }

    handleConnection(client: Socket) {
        console.log(`Client connected: ${client.id}`);
    }

    handleDisconnect(client: Socket) {
        console.log(`Client disconnected: ${client.id}`);
        // Remove from userSockets
        for (const [userId, socketId] of this.userSockets.entries()) {
            if (socketId === client.id) {
                this.userSockets.delete(userId);
                break;
            }
        }
    }

    @SubscribeMessage('register-user')
    handleRegisterUser(client: Socket, userId: string) {
        this.userSockets.set(userId, client.id);
        console.log(`User ${userId} registered with socket ${client.id}`);
    }

    @SubscribeMessage('send-message')
    async handleSendMessage(client: Socket, payload: { senderId: string; receiverId: string; content: string }) {
        const message = await this.messagesService.sendMessage(payload.senderId, payload.receiverId, payload.content);

        // Send to receiver if online
        const receiverSocketId = this.userSockets.get(payload.receiverId);
        if (receiverSocketId) {
            this.server.to(receiverSocketId).emit('message-received', message);
        }

        // Confirm to sender
        client.emit('message-sent', message);
    }

    @SubscribeMessage('message-read')
    handleMessageRead(client: Socket, messageId: string) {
        this.server.emit('message-read', { messageId });
    }
}
