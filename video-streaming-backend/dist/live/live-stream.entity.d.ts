import { User } from '../users/user.entity';
export declare enum StreamStatus {
    LIVE = "LIVE",
    ENDED = "ENDED"
}
export declare enum StreamType {
    SOLO = "SOLO",
    PARTY = "PARTY",
    MULTI = "MULTI",
    PK = "PK"
}
export declare class LiveStream {
    id: string;
    title: string;
    description: string;
    hostId: string;
    host: User;
    viewers: number;
    status: StreamStatus;
    type: StreamType;
    thumbnail: string;
    startedAt: Date;
    endedAt: Date;
    updatedAt: Date;
}
