import { UsersService } from './users.service';
import { User } from './user.entity';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(): Promise<User[]>;
    getBlockedUsers(): Promise<User[]>;
    blockUser(id: string): Promise<void>;
    unblockUser(id: string): Promise<void>;
    findOne(id: string): Promise<User>;
    update(id: string, updateData: Partial<User>): Promise<User>;
}
export declare class SupportController {
    submitFeedback(body: {
        content: string;
    }): Promise<{
        success: boolean;
    }>;
}
