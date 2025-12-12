import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get()
    async findAll(): Promise<User[]> {
        return this.usersService.findAll();
    }

    // Blocklist endpoints (stubbed)
    @Get('blocked')
    @UseGuards(JwtAuthGuard)
    async getBlockedUsers(): Promise<User[]> {
        return [];
    }

    @Post('blocked/:id')
    @UseGuards(JwtAuthGuard)
    async blockUser(@Param('id') id: string): Promise<void> {
        return;
    }

    @Delete('blocked/:id')
    @UseGuards(JwtAuthGuard)
    async unblockUser(@Param('id') id: string): Promise<void> {
        return;
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<User> {
        return this.usersService.findOne(id);
    }

    @Patch(':id')
    @UseGuards(JwtAuthGuard)
    async update(@Param('id') id: string, @Body() updateData: Partial<User>): Promise<User> {
        return this.usersService.update(id, updateData);
    }
}

@Controller('support')
export class SupportController {
    @Post('feedback')
    async submitFeedback(@Body() body: { content: string }) {
        return { success: true };
    }
}
