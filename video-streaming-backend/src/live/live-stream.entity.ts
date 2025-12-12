import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';

export enum StreamStatus {
    LIVE = 'LIVE',
    ENDED = 'ENDED',
}

export enum StreamType {
    SOLO = 'SOLO',
    PARTY = 'PARTY',
    MULTI = 'MULTI',
    PK = 'PK',
}

@Entity('live_streams')
export class LiveStream {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column({ nullable: true })
    description: string;

    @Column()
    hostId: string;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'hostId' })
    host: User;

    @Column({ default: 0 })
    viewers: number;

    @Column({
        type: 'enum',
        enum: StreamStatus,
        default: StreamStatus.LIVE,
    })
    status: StreamStatus;

    @Column({
        type: 'enum',
        enum: StreamType,
        default: StreamType.SOLO,
    })
    type: StreamType;

    @Column({ nullable: true })
    thumbnail: string;

    @CreateDateColumn()
    startedAt: Date;

    @Column({ nullable: true })
    endedAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
