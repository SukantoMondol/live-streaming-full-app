import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('gifts')
export class Gift {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column()
    image: string;

    @Column({ type: 'int' })
    price: number; // Price in diamonds

    @Column({ nullable: true })
    category: string;

    @CreateDateColumn()
    createdAt: Date;
}

@Entity('gift_transactions')
export class GiftTransaction {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    giftId: string;

    @Column()
    senderId: string;

    @Column()
    receiverId: string;

    @Column({ type: 'int', default: 1 })
    quantity: number;

    @Column({ type: 'int' })
    totalPrice: number;

    @CreateDateColumn()
    createdAt: Date;
}
