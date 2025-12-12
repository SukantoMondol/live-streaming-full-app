import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { AgencyService } from './agency.service';
import { Agency, AgencyMember } from './agency.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('agency')
export class AgencyController {
    constructor(private readonly agencyService: AgencyService) { }

    @Post()
    @UseGuards(JwtAuthGuard)
    async createAgency(
        @Body() body: { ownerId: string; name: string; description?: string }
    ): Promise<Agency> {
        return this.agencyService.createAgency(body.ownerId, body.name, body.description);
    }

    @Post(':id/join')
    @UseGuards(JwtAuthGuard)
    async joinAgency(
        @Param('id') agencyId: string,
        @Body() body: { userId: string }
    ): Promise<AgencyMember> {
        return this.agencyService.joinAgency(agencyId, body.userId);
    }

    @Get()
    async getAllAgencies(): Promise<Agency[]> {
        return this.agencyService.getAllAgencies();
    }

    @Get(':id')
    async getAgency(@Param('id') id: string): Promise<Agency> {
        return this.agencyService.getAgency(id);
    }

    @Get(':id/members')
    async getMembers(@Param('id') agencyId: string): Promise<AgencyMember[]> {
        return this.agencyService.getMembers(agencyId);
    }

    @Get('user/:userId')
    async getUserAgency(@Param('userId') userId: string): Promise<Agency | null> {
        return this.agencyService.getUserAgency(userId);
    }
}
