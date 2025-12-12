import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ nullable: true, unique: true })
    phone: string;

    @Column({ nullable: true })
    email: string;

    @Column({ nullable: true, select: false }) // Hide password by default
    password?: string; // Optional because google/facebook login might not have one

    @Column({ nullable: true })
    googleId: string;

    @Column({ nullable: true })
    facebookId: string;

    @Column({ default: 'User' })
    nickname: string;

    @Column({ nullable: true })
    avatar: string;

    @Column({ nullable: true })
    bio: string;

    @Column({ nullable: true })
    age: number;

    @Column({ nullable: true })
    gender: string;

    @Column({ default: 1 })
    level: number;

    @Column({ default: 0 })
    xp: number;

    @Column({ default: 0 })
    diamonds: number; // Real currency balance

    @Column({ default: 0 })
    coins: number; // Earned currency balance

    @Column({ default: 0 })
    vipLevel: number; // 0=None, 1=Normal, 2=Super, 3=Diamond

    @Column({ type: 'timestamp', nullable: true })
    vipExpiry: Date;

    @Column({ default: true })
    isActive: boolean;

    @Column({ default: false })
    isBanned: boolean;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
