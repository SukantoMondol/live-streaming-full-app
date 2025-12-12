import api from '../config/api.config';

export interface LiveStream {
    id: string;
    title: string;
    description?: string;
    hostId: string;
    host: {
        id: string;
        nickname: string;
        avatar?: string;
    };
    viewers: number;
    status: 'LIVE' | 'ENDED';
    type: 'SOLO' | 'PARTY' | 'MULTI' | 'PK';
    thumbnail?: string;
    startedAt: string;
    endedAt?: string;
}

export const liveService = {
    // Get all active live streams
    async getActiveStreams(type?: string): Promise<LiveStream[]> {
        const params = type ? { type } : {};
        const response = await api.get('/live/active', { params });
        return response.data;
    },

    // Get stream by ID
    async getStream(streamId: string): Promise<LiveStream> {
        const response = await api.get(`/live/${streamId}`);
        return response.data;
    },

    // Start a new live stream
    async startStream(hostId: string, title: string, type: string = 'SOLO', description?: string): Promise<LiveStream> {
        const response = await api.post('/live/start', { hostId, title, type, description });
        return response.data;
    },

    // End a live stream
    async endStream(streamId: string): Promise<LiveStream> {
        const response = await api.post(`/live/${streamId}/end`);
        return response.data;
    },

    // Join a stream
    async joinStream(streamId: string): Promise<LiveStream> {
        const response = await api.post(`/live/${streamId}/join`);
        return response.data;
    },

    // Leave a stream
    async leaveStream(streamId: string): Promise<LiveStream> {
        const response = await api.post(`/live/${streamId}/leave`);
        return response.data;
    },

    // Get streams by host
    async getHostStreams(hostId: string): Promise<LiveStream[]> {
        const response = await api.get(`/live/host/${hostId}`);
        return response.data;
    },
};

export default liveService;
