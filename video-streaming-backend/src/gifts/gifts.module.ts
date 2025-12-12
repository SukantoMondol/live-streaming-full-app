import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GiftsController } from './gifts.controller';
import { GiftsService } from './gifts.service';
import { Gift, GiftTransaction } from './gift.entity';
import { UsersModule } from '../users/users.module';
import { WalletModule } from '../wallet/wallet.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Gift, GiftTransaction]),
        UsersModule,
        WalletModule,
    ],
    controllers: [GiftsController],
    providers: [GiftsService],
    exports: [GiftsService],
})
export class GiftsModule { }
