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
exports.VideosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const video_entity_1 = require("./video.entity");
let VideosService = class VideosService {
    constructor(videosRepository) {
        this.videosRepository = videosRepository;
    }
    async create(createVideoDto) {
        const video = this.videosRepository.create(createVideoDto);
        return this.videosRepository.save(video);
    }
    async findAll(page = 1, limit = 20, category) {
        const query = this.videosRepository.createQueryBuilder('video')
            .leftJoinAndSelect('video.user', 'user')
            .orderBy('video.uploadDate', 'DESC');
        if (category) {
            query.where('video.category = :category', { category });
        }
        const [videos, total] = await query
            .skip((page - 1) * limit)
            .take(limit)
            .getManyAndCount();
        return { videos, total };
    }
    async findOne(id) {
        const video = await this.videosRepository.findOne({
            where: { id },
            relations: ['user'],
        });
        if (!video) {
            throw new common_1.NotFoundException('Video not found');
        }
        return video;
    }
    async search(query) {
        return this.videosRepository.createQueryBuilder('video')
            .leftJoinAndSelect('video.user', 'user')
            .where('video.title ILIKE :query', { query: `%${query}%` })
            .orWhere('video.description ILIKE :query', { query: `%${query}%` })
            .orderBy('video.views', 'DESC')
            .take(20)
            .getMany();
    }
    async incrementViews(id) {
        const video = await this.findOne(id);
        video.views += 1;
        return this.videosRepository.save(video);
    }
    async findByUser(userId) {
        return this.videosRepository.find({
            where: { userId },
            relations: ['user'],
            order: { uploadDate: 'DESC' },
        });
    }
};
exports.VideosService = VideosService;
exports.VideosService = VideosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(video_entity_1.Video)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], VideosService);
//# sourceMappingURL=videos.service.js.map