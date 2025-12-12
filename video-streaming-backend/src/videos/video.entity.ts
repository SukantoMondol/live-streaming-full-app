import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity('videos')
export class Video {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column()
    url: string;

    @Column({ nullable: true })
    thumbnail: string;

    @Column({ nullable: true })
    duration: string; // Format: "MM:SS"

    @Column({ default: 0 })
    views: number;

    @Column({ nullable: true })
    category: string;

    @Column()
    userId: string;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'userId' })
    user: User;

    @CreateDateColumn()
    uploadDate: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
