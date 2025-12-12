import { LiveService } from './live.service';
import { LiveStream, StreamType } from './live-stream.entity';
export declare class LiveController {
    private readonly liveService;
    constructor(liveService: LiveService);
    startStream(body: {
        hostId: string;
        title: string;
        type?: StreamType;
        description?: string;
    }): Promise<LiveStream>;
    endStream(id: string): Promise<LiveStream>;
    joinStream(id: string): Promise<LiveStream>;
    leaveStream(id: string): Promise<LiveStream>;
    getActiveStreams(type?: StreamType): Promise<LiveStream[]>;
    findByHost(hostId: string): Promise<LiveStream[]>;
    findOne(id: string): Promise<LiveStream>;
}
