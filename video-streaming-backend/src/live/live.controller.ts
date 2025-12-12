import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { LiveService } from './live.service';
import { LiveStream, StreamType } from './live-stream.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('live')
export class LiveController {
    constructor(private readonly liveService: LiveService) { }

    @Post('start')
    @UseGuards(JwtAuthGuard)
    async startStream(
        @Body() body: { hostId: string; title: string; type?: StreamType; description?: string }
    ): Promise<LiveStream> {
        return this.liveService.startStream(body.hostId, body.title, body.type, body.description);
    }

    @Post(':id/end')
    @UseGuards(JwtAuthGuard)
    async endStream(@Param('id') id: string): Promise<LiveStream> {
        return this.liveService.endStream(id);
    }

    @Post(':id/join')
    async joinStream(@Param('id') id: string): Promise<LiveStream> {
        return this.liveService.joinStream(id);
    }

    @Post(':id/leave')
    async leaveStream(@Param('id') id: string): Promise<LiveStream> {
        return this.liveService.leaveStream(id);
    }

    @Get('active')
    async getActiveStreams(@Query('type') type?: StreamType): Promise<LiveStream[]> {
        return this.liveService.getActiveStreams(type);
    }

    @Get('host/:hostId')
    async findByHost(@Param('hostId') hostId: string): Promise<LiveStream[]> {
        return this.liveService.findByHost(hostId);
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<LiveStream> {
        return this.liveService.findOne(id);
    }
}
