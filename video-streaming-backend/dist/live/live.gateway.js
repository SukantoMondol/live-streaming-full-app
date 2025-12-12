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
Object.defineProperty(exports, "__esModule", { value: true });
exports.LiveGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const live_service_1 = require("./live.service");
let LiveGateway = class LiveGateway {
    constructor(liveService) {
        this.liveService = liveService;
    }
    handleConnection(client) {
        console.log(`Client connected: ${client.id}`);
    }
    handleDisconnect(client) {
        console.log(`Client disconnected: ${client.id}`);
    }
    handleStreamStarted(client, payload) {
        this.server.emit('stream-started', payload);
    }
    handleStreamEnded(client, payload) {
        this.server.emit('stream-ended', payload);
    }
    handleViewerJoined(client, payload) {
        this.server.to(payload.streamId).emit('viewer-joined', payload);
    }
    handleViewerLeft(client, payload) {
        this.server.to(payload.streamId).emit('viewer-left', payload);
    }
    handleJoinStream(client, streamId) {
        client.join(streamId);
        console.log(`Client ${client.id} joined stream ${streamId}`);
    }
    handleLeaveStream(client, streamId) {
        client.leave(streamId);
        console.log(`Client ${client.id} left stream ${streamId}`);
    }
};
exports.LiveGateway = LiveGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], LiveGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('stream-started'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], LiveGateway.prototype, "handleStreamStarted", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('stream-ended'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], LiveGateway.prototype, "handleStreamEnded", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('viewer-joined'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], LiveGateway.prototype, "handleViewerJoined", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('viewer-left'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], LiveGateway.prototype, "handleViewerLeft", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('join-stream'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, String]),
    __metadata("design:returntype", void 0)
], LiveGateway.prototype, "handleJoinStream", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('leave-stream'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, String]),
    __metadata("design:returntype", void 0)
], LiveGateway.prototype, "handleLeaveStream", null);
exports.LiveGateway = LiveGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({ cors: true }),
    __metadata("design:paramtypes", [live_service_1.LiveService])
], LiveGateway);
//# sourceMappingURL=live.gateway.js.map