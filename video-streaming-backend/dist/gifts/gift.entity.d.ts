export declare class Gift {
    id: string;
    name: string;
    image: string;
    price: number;
    category: string;
    createdAt: Date;
}
export declare class GiftTransaction {
    id: string;
    giftId: string;
    senderId: string;
    receiverId: string;
    quantity: number;
    totalPrice: number;
    createdAt: Date;
}
