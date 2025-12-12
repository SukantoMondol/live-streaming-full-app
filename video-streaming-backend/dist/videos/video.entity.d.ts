import { User } from '../users/user.entity';
export declare class Video {
    id: string;
    title: string;
    description: string;
    url: string;
    thumbnail: string;
    duration: string;
    views: number;
    category: string;
    userId: string;
    user: User;
    uploadDate: Date;
    updatedAt: Date;
}
