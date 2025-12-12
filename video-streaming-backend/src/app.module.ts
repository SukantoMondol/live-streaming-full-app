import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { WalletModule } from './wallet/wallet.module';
import { VideosModule } from './videos/videos.module';
import { LiveModule } from './live/live.module';
import { GiftsModule } from './gifts/gifts.module';
import { MessagesModule } from './messages/messages.module';
import { AgencyModule } from './agency/agency.module';
import { User } from './users/user.entity';
import { WalletTransaction } from './wallet/wallet.entity';
import { Video } from './videos/video.entity';
import { LiveStream } from './live/live-stream.entity';
import { Gift, GiftTransaction } from './gifts/gift.entity';
import { Message } from './messages/message.entity';
import { Agency, AgencyMember } from './agency/agency.entity';
import { StorageModule } from './storage/storage.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        entities: [
          User,
          WalletTransaction,
          Video,
          LiveStream,
          Gift,
          GiftTransaction,
          Message,
          Agency,
          AgencyMember,
        ],
        synchronize: configService.get<boolean>('DB_SYNC'),
      }),
      inject: [ConfigService],
    }),
    UsersModule,
    AuthModule,
    WalletModule,
    VideosModule,
    LiveModule,
    GiftsModule,
    MessagesModule,
    AgencyModule,
    StorageModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }

