import api from '../config/api.config';

export interface Agency {
    id: string;
    name: string;
    description?: string;
    logo?: string;
    ownerId: string;
    memberCount: number;
    createdAt: string;
}

export const agencyService = {
    // Create a new agency
    async createAgency(data: { name: string; description?: string; logo?: string; contactInfo?: string }): Promise<Agency> {
        const response = await api.post('/agencies', data);
        return response.data;
    },

    // Get all agencies (for joining)
    async getAgencies(): Promise<Agency[]> {
        const response = await api.get('/agencies');
        return response.data;
    },

    // Get my agency (if owner or member)
    async getMyAgency(): Promise<Agency | null> {
        try {
            const response = await api.get('/agencies/my');
            return response.data;
        } catch (error) {
            return null;
        }
    },

    // Join an agency
    async joinAgency(agencyId: string, message?: string): Promise<void> {
        await api.post(`/agencies/${agencyId}/join`, { message });
    },

    // Leave current agency
    async leaveAgency(): Promise<void> {
        await api.post('/agencies/leave');
    }
};

export default agencyService;
