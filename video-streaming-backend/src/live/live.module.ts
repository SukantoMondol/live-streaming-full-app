import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LiveController } from './live.controller';
import { LiveService } from './live.service';
import { LiveGateway } from './live.gateway';
import { LiveStream } from './live-stream.entity';
import { UsersModule } from '../users/users.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([LiveStream]),
        UsersModule,
    ],
    controllers: [LiveController],
    providers: [LiveService, LiveGateway],
    exports: [LiveService],
})
export class LiveModule { }
