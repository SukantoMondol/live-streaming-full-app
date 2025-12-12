import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AgencyController } from './agency.controller';
import { AgencyService } from './agency.service';
import { Agency, AgencyMember } from './agency.entity';
import { UsersModule } from '../users/users.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([Agency, AgencyMember]),
        UsersModule,
    ],
    controllers: [AgencyController],
    providers: [AgencyService],
    exports: [AgencyService],
})
export class AgencyModule { }
