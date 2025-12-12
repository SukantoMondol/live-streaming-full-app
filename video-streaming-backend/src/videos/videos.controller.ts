import { Controller, Get, Post, Body, Param, Query, Patch, UseGuards } from '@nestjs/common';
import { VideosService } from './videos.service';
import { Video } from './video.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('videos')
export class VideosController {
    constructor(private readonly videosService: VideosService) { }

    @Post()
    @UseGuards(JwtAuthGuard)
    async create(@Body() createVideoDto: Partial<Video>): Promise<Video> {
        return this.videosService.create(createVideoDto);
    }

    @Get()
    async findAll(
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 20,
        @Query('category') category?: string,
    ): Promise<{ videos: Video[], total: number }> {
        return this.videosService.findAll(page, limit, category);
    }

    @Get('search')
    async search(@Query('q') query: string): Promise<Video[]> {
        return this.videosService.search(query);
    }

    @Get('user/:userId')
    async findByUser(@Param('userId') userId: string): Promise<Video[]> {
        return this.videosService.findByUser(userId);
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<Video> {
        return this.videosService.findOne(id);
    }

    @Patch(':id/views')
    async incrementViews(@Param('id') id: string): Promise<Video> {
        return this.videosService.incrementViews(id);
    }
}
