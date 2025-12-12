import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { LiveService } from './live.service';
export declare class LiveGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private liveService;
    server: Server;
    constructor(liveService: LiveService);
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleStreamStarted(client: Socket, payload: any): void;
    handleStreamEnded(client: Socket, payload: any): void;
    handleViewerJoined(client: Socket, payload: any): void;
    handleViewerLeft(client: Socket, payload: any): void;
    handleJoinStream(client: Socket, streamId: string): void;
    handleLeaveStream(client: Socket, streamId: string): void;
}
