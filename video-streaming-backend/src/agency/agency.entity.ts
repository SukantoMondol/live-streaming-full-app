import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';

export enum AgencyRole {
    OWNER = 'OWNER',
    ADMIN = 'ADMIN',
    HOST = 'HOST',
}

@Entity('agencies')
export class Agency {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column()
    ownerId: string;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'ownerId' })
    owner: User;

    @CreateDateColumn()
    createdAt: Date;
}

@Entity('agency_members')
export class AgencyMember {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    agencyId: string;

    @ManyToOne(() => Agency)
    @JoinColumn({ name: 'agencyId' })
    agency: Agency;

    @Column()
    userId: string;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'userId' })
    user: User;

    @Column({
        type: 'enum',
        enum: AgencyRole,
        default: AgencyRole.HOST,
    })
    role: AgencyRole;

    @CreateDateColumn()
    joinedAt: Date;
}
