import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Video } from './video.entity';

@Injectable()
export class VideosService {
    constructor(
        @InjectRepository(Video)
        private videosRepository: Repository<Video>,
    ) { }

    async create(createVideoDto: Partial<Video>): Promise<Video> {
        const video = this.videosRepository.create(createVideoDto);
        return this.videosRepository.save(video);
    }

    async findAll(page: number = 1, limit: number = 20, category?: string): Promise<{ videos: Video[], total: number }> {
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

    async findOne(id: string): Promise<Video> {
        const video = await this.videosRepository.findOne({
            where: { id },
            relations: ['user'],
        });

        if (!video) {
            throw new NotFoundException('Video not found');
        }

        return video;
    }

    async search(query: string): Promise<Video[]> {
        return this.videosRepository.createQueryBuilder('video')
            .leftJoinAndSelect('video.user', 'user')
            .where('video.title ILIKE :query', { query: `%${query}%` })
            .orWhere('video.description ILIKE :query', { query: `%${query}%` })
            .orderBy('video.views', 'DESC')
            .take(20)
            .getMany();
    }

    async incrementViews(id: string): Promise<Video> {
        const video = await this.findOne(id);
        video.views += 1;
        return this.videosRepository.save(video);
    }

    async findByUser(userId: string): Promise<Video[]> {
        return this.videosRepository.find({
            where: { userId },
            relations: ['user'],
            order: { uploadDate: 'DESC' },
        });
    }
}
