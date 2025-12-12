import {
    WebSocketGateway,
    WebSocketServer,
    SubscribeMessage,
    OnGatewayConnection,
    OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { LiveService } from './live.service';

@WebSocketGateway({ cors: true })
export class LiveGateway implements OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer()
    server: Server;

    constructor(private liveService: LiveService) { }

    handleConnection(client: Socket) {
        console.log(`Client connected: ${client.id}`);
    }

    handleDisconnect(client: Socket) {
        console.log(`Client disconnected: ${client.id}`);
    }

    @SubscribeMessage('stream-started')
    handleStreamStarted(client: Socket, payload: any) {
        this.server.emit('stream-started', payload);
    }

    @SubscribeMessage('stream-ended')
    handleStreamEnded(client: Socket, payload: any) {
        this.server.emit('stream-ended', payload);
    }

    @SubscribeMessage('viewer-joined')
    handleViewerJoined(client: Socket, payload: any) {
        this.server.to(payload.streamId).emit('viewer-joined', payload);
    }

    @SubscribeMessage('viewer-left')
    handleViewerLeft(client: Socket, payload: any) {
        this.server.to(payload.streamId).emit('viewer-left', payload);
    }

    @SubscribeMessage('join-stream')
    handleJoinStream(client: Socket, streamId: string) {
        client.join(streamId);
        console.log(`Client ${client.id} joined stream ${streamId}`);
    }

    @SubscribeMessage('leave-stream')
    handleLeaveStream(client: Socket, streamId: string) {
        client.leave(streamId);
        console.log(`Client ${client.id} left stream ${streamId}`);
    }
}
