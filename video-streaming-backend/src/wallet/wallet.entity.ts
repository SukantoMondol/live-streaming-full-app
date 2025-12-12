import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';

export enum TransactionType {
    RECHARGE = 'RECHARGE',
    GIFT_SENT = 'GIFT_SENT',
    GIFT_RECEIVED = 'GIFT_RECEIVED',
    EXCHANGE = 'EXCHANGE',
    WITHDRAW = 'WITHDRAW',
    DAILY_REWARD = 'DAILY_REWARD',
    COIN_GRAB = 'COIN_GRAB',
}

@Entity('wallet_transactions')
export class WalletTransaction {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'enum', enum: TransactionType })
    type: TransactionType;

    // Amount checks
    @Column({ type: 'int' })
    amount: number;

    @Column({ type: 'varchar', length: 10 })
    currency: 'DIAMOND' | 'COIN';

    // Relations
    @Column()
    userId: string;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'userId' })
    user: User;

    @Column({ nullable: true })
    relatedUserId: string; // Sender or Receiver ID

    @CreateDateColumn()
    createdAt: Date;
}
