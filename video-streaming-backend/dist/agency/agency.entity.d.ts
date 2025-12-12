import { User } from '../users/user.entity';
export declare enum AgencyRole {
    OWNER = "OWNER",
    ADMIN = "ADMIN",
    HOST = "HOST"
}
export declare class Agency {
    id: string;
    name: string;
    description: string;
    ownerId: string;
    owner: User;
    createdAt: Date;
}
export declare class AgencyMember {
    id: string;
    agencyId: string;
    agency: Agency;
    userId: string;
    user: User;
    role: AgencyRole;
    joinedAt: Date;
}
