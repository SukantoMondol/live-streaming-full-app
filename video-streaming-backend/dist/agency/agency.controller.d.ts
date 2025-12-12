import { AgencyService } from './agency.service';
import { Agency, AgencyMember } from './agency.entity';
export declare class AgencyController {
    private readonly agencyService;
    constructor(agencyService: AgencyService);
    createAgency(body: {
        ownerId: string;
        name: string;
        description?: string;
    }): Promise<Agency>;
    joinAgency(agencyId: string, body: {
        userId: string;
    }): Promise<AgencyMember>;
    getAllAgencies(): Promise<Agency[]>;
    getAgency(id: string): Promise<Agency>;
    getMembers(agencyId: string): Promise<AgencyMember[]>;
    getUserAgency(userId: string): Promise<Agency | null>;
}
