import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Agency, AgencyMember, AgencyRole } from './agency.entity';

@Injectable()
export class AgencyService {
    constructor(
        @InjectRepository(Agency)
        private agencyRepository: Repository<Agency>,
        @InjectRepository(AgencyMember)
        private agencyMemberRepository: Repository<AgencyMember>,
    ) { }

    async createAgency(ownerId: string, name: string, description?: string): Promise<Agency> {
        // Check if user already owns an agency
        const existing = await this.agencyRepository.findOne({ where: { ownerId } });
        if (existing) {
            throw new BadRequestException('User already owns an agency');
        }

        const agency = this.agencyRepository.create({
            ownerId,
            name,
            description,
        });
        const savedAgency = await this.agencyRepository.save(agency);

        // Add owner as member
        await this.addMember(savedAgency.id, ownerId, AgencyRole.OWNER);

        return savedAgency;
    }

    async joinAgency(agencyId: string, userId: string): Promise<AgencyMember> {
        // Check if already a member
        const existing = await this.agencyMemberRepository.findOne({
            where: { agencyId, userId },
        });
        if (existing) {
            throw new BadRequestException('User is already a member');
        }

        return this.addMember(agencyId, userId, AgencyRole.HOST);
    }

    async addMember(agencyId: string, userId: string, role: AgencyRole = AgencyRole.HOST): Promise<AgencyMember> {
        const member = this.agencyMemberRepository.create({
            agencyId,
            userId,
            role,
        });
        return this.agencyMemberRepository.save(member);
    }

    async getAgency(id: string): Promise<Agency> {
        const agency = await this.agencyRepository.findOne({
            where: { id },
            relations: ['owner'],
        });

        if (!agency) {
            throw new NotFoundException('Agency not found');
        }

        return agency;
    }

    async getMembers(agencyId: string): Promise<AgencyMember[]> {
        return this.agencyMemberRepository.find({
            where: { agencyId },
            relations: ['user', 'agency'],
            order: { joinedAt: 'DESC' },
        });
    }

    async getUserAgency(userId: string): Promise<Agency | null> {
        const membership = await this.agencyMemberRepository.findOne({
            where: { userId },
            relations: ['agency'],
        });

        return membership ? membership.agency : null;
    }

    async getAllAgencies(): Promise<Agency[]> {
        return this.agencyRepository.find({
            relations: ['owner'],
            order: { createdAt: 'DESC' },
        });
    }
}
