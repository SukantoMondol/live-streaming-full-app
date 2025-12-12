import { Repository } from 'typeorm';
import { Agency, AgencyMember, AgencyRole } from './agency.entity';
export declare class AgencyService {
    private agencyRepository;
    private agencyMemberRepository;
    constructor(agencyRepository: Repository<Agency>, agencyMemberRepository: Repository<AgencyMember>);
    createAgency(ownerId: string, name: string, description?: string): Promise<Agency>;
    joinAgency(agencyId: string, userId: string): Promise<AgencyMember>;
    addMember(agencyId: string, userId: string, role?: AgencyRole): Promise<AgencyMember>;
    getAgency(id: string): Promise<Agency>;
    getMembers(agencyId: string): Promise<AgencyMember[]>;
    getUserAgency(userId: string): Promise<Agency | null>;
    getAllAgencies(): Promise<Agency[]>;
}
