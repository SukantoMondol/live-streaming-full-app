import { VideosService } from './videos.service';
import { Video } from './video.entity';
export declare class VideosController {
    private readonly videosService;
    constructor(videosService: VideosService);
    create(createVideoDto: Partial<Video>): Promise<Video>;
    findAll(page?: number, limit?: number, category?: string): Promise<{
        videos: Video[];
        total: number;
    }>;
    search(query: string): Promise<Video[]>;
    findByUser(userId: string): Promise<Video[]>;
    findOne(id: string): Promise<Video>;
    incrementViews(id: string): Promise<Video>;
}
