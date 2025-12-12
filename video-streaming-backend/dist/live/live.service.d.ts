import { Repository } from 'typeorm';
import { LiveStream, StreamType } from './live-stream.entity';
export declare class LiveService {
    private liveStreamRepository;
    constructor(liveStreamRepository: Repository<LiveStream>);
    startStream(hostId: string, title: string, type?: StreamType, description?: string): Promise<LiveStream>;
    endStream(streamId: string): Promise<LiveStream>;
    joinStream(streamId: string): Promise<LiveStream>;
    leaveStream(streamId: string): Promise<LiveStream>;
    getActiveStreams(type?: StreamType): Promise<LiveStream[]>;
    findOne(id: string): Promise<LiveStream>;
    findByHost(hostId: string): Promise<LiveStream[]>;
}
