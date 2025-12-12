import api from '../config/api.config';

export interface Video {
    id: string;
    title: string;
    description: string;
    url: string;
    thumbnailUrl: string;
    views: number;
    uploadDate: string;
    user: {
        id: string;
        nickname: string;
        avatar?: string;
    };
    category?: string;
}

export const videoService = {
    // Get all videos (feed)
    async getVideos(page: number = 1, limit: number = 20, category?: string): Promise<{ videos: Video[]; total: number }> {
        const response = await api.get('/videos', {
            params: { page, limit, category }
        });
        return response.data;
    },

    // Get single video details
    async getVideoDetails(id: string): Promise<Video> {
        const response = await api.get(`/videos/${id}`);
        return response.data;
    },

    // Search videos
    async searchVideos(query: string): Promise<Video[]> {
        const response = await api.get('/videos/search', {
            params: { query }
        });
        return response.data;
    },

    // Get user videos
    async getUserVideos(userId: string): Promise<Video[]> {
        const response = await api.get(`/videos/user/${userId}`);
        return response.data;
    }
};

export default videoService;
