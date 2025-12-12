import { Controller, Get, Post, Body, Param, Patch, UseGuards, Req } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { Message } from './message.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('messages')
export class MessagesController {
    constructor(private readonly messagesService: MessagesService) { }

    @Post()
    @UseGuards(JwtAuthGuard)
    async sendMessage(
        @Body() body: { senderId: string; receiverId: string; content: string }
    ): Promise<Message> {
        return this.messagesService.sendMessage(body.senderId, body.receiverId, body.content);
    }

    @Get('conversations')
    @UseGuards(JwtAuthGuard)
    async getConversations(@Req() req: any): Promise<any[]> {
        return this.messagesService.getConversations(req.user.userId);
    }

    @Get(':userId')
    @UseGuards(JwtAuthGuard)
    async getConversation(
        @Param('userId') partnerId: string,
        @Req() req: any
    ): Promise<Message[]> {
        return this.messagesService.getConversation(req.user.userId, partnerId);
    }

    @Patch(':id/read')
    @UseGuards(JwtAuthGuard)
    async markAsRead(@Param('id') id: string): Promise<Message> {
        return this.messagesService.markAsRead(id);
    }

    @Patch('conversation/:partnerId/read')
    @UseGuards(JwtAuthGuard)
    async markConversationAsRead(
        @Param('partnerId') partnerId: string,
        @Req() req: any
    ): Promise<void> {
        return this.messagesService.markConversationAsRead(req.user.userId, partnerId);
    }
}
