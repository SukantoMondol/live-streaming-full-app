import { Repository } from 'typeorm';
import { Video } from './video.entity';
export declare class VideosService {
    private videosRepository;
    constructor(videosRepository: Repository<Video>);
    create(createVideoDto: Partial<Video>): Promise<Video>;
    findAll(page?: number, limit?: number, category?: string): Promise<{
        videos: Video[];
        total: number;
    }>;
    findOne(id: string): Promise<Video>;
    search(query: string): Promise<Video[]>;
    incrementViews(id: string): Promise<Video>;
    findByUser(userId: string): Promise<Video[]>;
}
