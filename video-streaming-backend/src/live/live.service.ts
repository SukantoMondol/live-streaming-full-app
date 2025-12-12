import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LiveStream, StreamStatus, StreamType } from './live-stream.entity';

@Injectable()
export class LiveService {
    constructor(
        @InjectRepository(LiveStream)
        private liveStreamRepository: Repository<LiveStream>,
    ) { }

    async startStream(hostId: string, title: string, type: StreamType = StreamType.SOLO, description?: string): Promise<LiveStream> {
        const stream = this.liveStreamRepository.create({
            hostId,
            title,
            type,
            description,
            status: StreamStatus.LIVE,
        });
        return this.liveStreamRepository.save(stream);
    }

    async endStream(streamId: string): Promise<LiveStream> {
        const stream = await this.findOne(streamId);
        stream.status = StreamStatus.ENDED;
        stream.endedAt = new Date();
        return this.liveStreamRepository.save(stream);
    }

    async joinStream(streamId: string): Promise<LiveStream> {
        const stream = await this.findOne(streamId);
        stream.viewers += 1;
        return this.liveStreamRepository.save(stream);
    }

    async leaveStream(streamId: string): Promise<LiveStream> {
        const stream = await this.findOne(streamId);
        if (stream.viewers > 0) {
            stream.viewers -= 1;
        }
        return this.liveStreamRepository.save(stream);
    }

    async getActiveStreams(type?: StreamType): Promise<LiveStream[]> {
        const query = this.liveStreamRepository.createQueryBuilder('stream')
            .leftJoinAndSelect('stream.host', 'host')
            .where('stream.status = :status', { status: StreamStatus.LIVE })
            .orderBy('stream.viewers', 'DESC');

        if (type) {
            query.andWhere('stream.type = :type', { type });
        }

        return query.getMany();
    }

    async findOne(id: string): Promise<LiveStream> {
        const stream = await this.liveStreamRepository.findOne({
            where: { id },
            relations: ['host'],
        });

        if (!stream) {
            throw new NotFoundException('Stream not found');
        }

        return stream;
    }

    async findByHost(hostId: string): Promise<LiveStream[]> {
        return this.liveStreamRepository.find({
            where: { hostId },
            relations: ['host'],
            order: { startedAt: 'DESC' },
        });
    }
}
