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
exports.LiveService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const live_stream_entity_1 = require("./live-stream.entity");
let LiveService = class LiveService {
    constructor(liveStreamRepository) {
        this.liveStreamRepository = liveStreamRepository;
    }
    async startStream(hostId, title, type = live_stream_entity_1.StreamType.SOLO, description) {
        const stream = this.liveStreamRepository.create({
            hostId,
            title,
            type,
            description,
            status: live_stream_entity_1.StreamStatus.LIVE,
        });
        return this.liveStreamRepository.save(stream);
    }
    async endStream(streamId) {
        const stream = await this.findOne(streamId);
        stream.status = live_stream_entity_1.StreamStatus.ENDED;
        stream.endedAt = new Date();
        return this.liveStreamRepository.save(stream);
    }
    async joinStream(streamId) {
        const stream = await this.findOne(streamId);
        stream.viewers += 1;
        return this.liveStreamRepository.save(stream);
    }
    async leaveStream(streamId) {
        const stream = await this.findOne(streamId);
        if (stream.viewers > 0) {
            stream.viewers -= 1;
        }
        return this.liveStreamRepository.save(stream);
    }
    async getActiveStreams(type) {
        const query = this.liveStreamRepository.createQueryBuilder('stream')
            .leftJoinAndSelect('stream.host', 'host')
            .where('stream.status = :status', { status: live_stream_entity_1.StreamStatus.LIVE })
            .orderBy('stream.viewers', 'DESC');
        if (type) {
            query.andWhere('stream.type = :type', { type });
        }
        return query.getMany();
    }
    async findOne(id) {
        const stream = await this.liveStreamRepository.findOne({
            where: { id },
            relations: ['host'],
        });
        if (!stream) {
            throw new common_1.NotFoundException('Stream not found');
        }
        return stream;
    }
    async findByHost(hostId) {
        return this.liveStreamRepository.find({
            where: { hostId },
            relations: ['host'],
            order: { startedAt: 'DESC' },
        });
    }
};
exports.LiveService = LiveService;
exports.LiveService = LiveService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(live_stream_entity_1.LiveStream)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], LiveService);
//# sourceMappingURL=live.service.js.map