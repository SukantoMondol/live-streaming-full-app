import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';

// This script seeds the database with comprehensive test data
async function seed() {
    const AppDataSource = new DataSource({
        type: 'postgres',
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT || '5433'),
        username: process.env.DB_USERNAME || 'admin',
        password: process.env.DB_PASSWORD || 'adminpassword',
        database: process.env.DB_DATABASE || 'videostreaming',
        entities: ['dist/**/*.entity.js'],
        synchronize: false,
    });

    await AppDataSource.initialize();
    console.log('✅ Database connected');

    // Seed Users (20 users)
    const userRepo = AppDataSource.getRepository('User');
    const hashedPassword = await bcrypt.hash('123456', 10);

    const users = [
        { phone: '1234567890', password: hashedPassword, nickname: 'Alex Rivers', diamonds: 10000, coins: 5000, level: 15, xp: 4500, avatar: 'https://i.pravatar.cc/150?img=12', bio: 'Music lover 🎵 | Live every day', age: 25, gender: 'male' },
        { phone: '0987654321', password: hashedPassword, nickname: 'Emma Stone', diamonds: 15000, coins: 8000, level: 18, xp: 6200, avatar: 'https://i.pravatar.cc/150?img=5', bio: 'Gamer girl 🎮 | Always online', age: 22, gender: 'female' },
        { phone: '5555555555', password: hashedPassword, nickname: 'Mike Johnson', diamonds: 5000, coins: 3000, level: 10, xp: 2100, avatar: 'https://i.pravatar.cc/150?img=13', bio: 'Just here to chat and chill', age: 28, gender: 'male' },
        { phone: '1112223333', password: hashedPassword, nickname: 'Sophia Lee', diamonds: 20000, coins: 12000, level: 25, xp: 8900, avatar: 'https://i.pravatar.cc/150?img=9', bio: 'Singer 🎤 | DM for collabs', age: 24, gender: 'female' },
        { phone: '4445556666', password: hashedPassword, nickname: 'David Chen', diamonds: 8000, coins: 4500, level: 12, xp: 3200, avatar: 'https://i.pravatar.cc/150?img=14', bio: 'Tech enthusiast | Crypto trader', age: 30, gender: 'male' },
        { phone: '7778889999', password: hashedPassword, nickname: 'Olivia Brown', diamonds: 18000, coins: 9500, level: 20, xp: 7100, avatar: 'https://i.pravatar.cc/150?img=10', bio: 'Dancer 💃 | Fitness freak', age: 21, gender: 'female' },
        { phone: '1231231234', password: hashedPassword, nickname: 'James Wilson', diamonds: 6000, coins: 3500, level: 8, xp: 1800, avatar: 'https://i.pravatar.cc/150?img=15', bio: 'Sports fan ⚽ | Weekend warrior', age: 27, gender: 'male' },
        { phone: '3213213210', password: hashedPassword, nickname: 'Ava Martinez', diamonds: 22000, coins: 13000, level: 28, xp: 10500, avatar: 'https://i.pravatar.cc/150?img=1', bio: 'Influencer ✨ | Fashion & Beauty', age: 23, gender: 'female' },
        { phone: '6546546540', password: hashedPassword, nickname: 'Ryan Taylor', diamonds: 7500, coins: 4000, level: 11, xp: 2800, avatar: 'https://i.pravatar.cc/150?img=16', bio: 'Photographer 📸 | Travel addict', age: 29, gender: 'male' },
        { phone: '9879879870', password: hashedPassword, nickname: 'Isabella Garcia', diamonds: 16000, coins: 8500, level: 19, xp: 6800, avatar: 'https://i.pravatar.cc/150?img=2', bio: 'Artist 🎨 | Creative soul', age: 26, gender: 'female' },
        { phone: '1471471470', password: hashedPassword, nickname: 'Ethan Moore', diamonds: 9000, coins: 5500, level: 14, xp: 4100, avatar: 'https://i.pravatar.cc/150?img=17', bio: 'Streamer | Gaming 24/7', age: 24, gender: 'male' },
        { phone: '2582582580', password: hashedPassword, nickname: 'Mia Anderson', diamonds: 12000, coins: 7000, level: 16, xp: 5200, avatar: 'https://i.pravatar.cc/150?img=3', bio: 'Foodie 🍕 | Love cooking', age: 25, gender: 'female' },
        { phone: '3693693690', password: hashedPassword, nickname: 'Noah Thomas', diamonds: 5500, coins: 3200, level: 9, xp: 2000, avatar: 'https://i.pravatar.cc/150?img=18', bio: 'Coder by day, gamer by night', age: 31, gender: 'male' },
        { phone: '7417417410', password: hashedPassword, nickname: 'Charlotte White', diamonds: 19000, coins: 10000, level: 22, xp: 7900, avatar: 'https://i.pravatar.cc/150?img=4', bio: 'Model 📷 | Lifestyle blogger', age: 22, gender: 'female' },
        { phone: '8528528520', password: hashedPassword, nickname: 'Liam Harris', diamonds: 8500, coins: 4800, level: 13, xp: 3600, avatar: 'https://i.pravatar.cc/150?img=19', bio: 'Musician 🎸 | Rock & Roll', age: 28, gender: 'male' },
        { phone: '9639639630', password: hashedPassword, nickname: 'Amelia Clark', diamonds: 14000, coins: 7500, level: 17, xp: 5800, avatar: 'https://i.pravatar.cc/150?img=6', bio: 'Yoga instructor 🧘 | Wellness', age: 27, gender: 'female' },
        { phone: '1591591590', password: hashedPassword, nickname: 'Lucas Lewis', diamonds: 6500, coins: 3800, level: 10, xp: 2400, avatar: 'https://i.pravatar.cc/150?img=20', bio: 'Entrepreneur | Startup life', age: 32, gender: 'male' },
        { phone: '3573573570', password: hashedPassword, nickname: 'Harper Walker', diamonds: 17000, coins: 9000, level: 21, xp: 7500, avatar: 'https://i.pravatar.cc/150?img=7', bio: 'Content creator 🎬 | Vlogger', age: 23, gender: 'female' },
        { phone: '7537537530', password: hashedPassword, nickname: 'Benjamin Hall', diamonds: 7000, coins: 4200, level: 11, xp: 2900, avatar: 'https://i.pravatar.cc/150?img=21', bio: 'Fitness coach 💪 | Healthy living', age: 29, gender: 'male' },
        { phone: '9519519510', password: hashedPassword, nickname: 'Evelyn Young', diamonds: 21000, coins: 11500, level: 24, xp: 8500, avatar: 'https://i.pravatar.cc/150?img=8', bio: 'Actress 🎭 | Theater & Film', age: 26, gender: 'female' },
    ];

    const createdUsers = [];
    for (const userData of users) {
        const existing = await userRepo.findOne({ where: { phone: userData.phone } });
        if (existing) {
            await userRepo.update(existing.id, userData);
            createdUsers.push(existing);
            console.log(`🔄 Updated user: ${userData.nickname}`);
        } else {
            const newUser = await userRepo.save(userData);
            createdUsers.push(newUser);
            console.log(`✅ Created user: ${userData.nickname}`);
        }
    }

    // Seed Gifts
    const giftRepo = AppDataSource.getRepository('Gift');
    const gifts = [
        { name: 'Rose', image: 'rose.png', price: 10, category: 'Flowers' },
        { name: 'Heart', image: 'heart.png', price: 50, category: 'Love' },
        { name: 'Diamond Ring', image: 'ring.png', price: 500, category: 'Luxury' },
        { name: 'Crown', image: 'crown.png', price: 1000, category: 'Luxury' },
        { name: 'Cake', image: 'cake.png', price: 100, category: 'Food' },
        { name: 'Teddy Bear', image: 'teddy.png', price: 200, category: 'Toys' },
        { name: 'Champagne', image: 'champagne.png', price: 300, category: 'Drinks' },
        { name: 'Sports Car', image: 'car.png', price: 5000, category: 'Luxury' },
        { name: 'Yacht', image: 'yacht.png', price: 10000, category: 'Luxury' },
        { name: 'Fireworks', image: 'fireworks.png', price: 800, category: 'Special' },
    ];

    for (const giftData of gifts) {
        const existing = await giftRepo.findOne({ where: { name: giftData.name } });
        if (!existing) {
            await giftRepo.save(giftData);
            console.log(`✅ Created gift: ${giftData.name}`);
        }
    }

    // Seed Messages
    const messageRepo = AppDataSource.getRepository('Message');
    const allUsers = await userRepo.find();

    if (allUsers.length >= 5) {
        const messages = [
            { senderId: allUsers[0].id, receiverId: allUsers[1].id, content: 'Hey! How are you doing?', isRead: true },
            { senderId: allUsers[1].id, receiverId: allUsers[0].id, content: 'I\'m great! Thanks for asking 😊', isRead: true },
            { senderId: allUsers[0].id, receiverId: allUsers[1].id, content: 'Want to join my live stream later?', isRead: false },
            { senderId: allUsers[2].id, receiverId: allUsers[3].id, content: 'Nice profile! Let\'s connect', isRead: true },
            { senderId: allUsers[3].id, receiverId: allUsers[2].id, content: 'Thanks! Sure, let\'s chat', isRead: true },
            { senderId: allUsers[4].id, receiverId: allUsers[5].id, content: 'Are you streaming tonight?', isRead: false },
            { senderId: allUsers[6].id, receiverId: allUsers[7].id, content: 'Love your content! 🔥', isRead: true },
            { senderId: allUsers[7].id, receiverId: allUsers[6].id, content: 'Thank you so much! 💕', isRead: true },
            { senderId: allUsers[8].id, receiverId: allUsers[9].id, content: 'Want to do a collab?', isRead: false },
            { senderId: allUsers[1].id, receiverId: allUsers[4].id, content: 'Hey, saw your video. Amazing!', isRead: true },
        ];

        for (const msgData of messages) {
            await messageRepo.save(msgData);
        }
        console.log(`✅ Created ${messages.length} messages`);
    }

    // Seed Agencies
    const agencyRepo = AppDataSource.getRepository('Agency');
    const agencyMemberRepo = AppDataSource.getRepository('AgencyMember');

    if (allUsers.length >= 10) {
        const agencies = [
            { name: 'Star Streamers', description: 'Top tier content creators and streamers', ownerId: allUsers[0].id },
            { name: 'Gaming Legends', description: 'Elite gaming community', ownerId: allUsers[4].id },
            { name: 'Music Vibes', description: 'Musicians and singers unite', ownerId: allUsers[7].id },
        ];

        const createdAgencies = [];
        for (const agencyData of agencies) {
            const existing = await agencyRepo.findOne({ where: { name: agencyData.name } });
            if (!existing) {
                const agency = await agencyRepo.save(agencyData);
                createdAgencies.push(agency);
                console.log(`✅ Created agency: ${agencyData.name}`);
            } else {
                createdAgencies.push(existing);
            }
        }

        // Add agency members
        const agencyMembers = [
            { agencyId: createdAgencies[0].id, userId: allUsers[0].id, role: 'OWNER' },
            { agencyId: createdAgencies[0].id, userId: allUsers[1].id, role: 'ADMIN' },
            { agencyId: createdAgencies[0].id, userId: allUsers[2].id, role: 'HOST' },
            { agencyId: createdAgencies[0].id, userId: allUsers[3].id, role: 'HOST' },
            { agencyId: createdAgencies[1].id, userId: allUsers[4].id, role: 'OWNER' },
            { agencyId: createdAgencies[1].id, userId: allUsers[5].id, role: 'HOST' },
            { agencyId: createdAgencies[1].id, userId: allUsers[6].id, role: 'HOST' },
            { agencyId: createdAgencies[2].id, userId: allUsers[7].id, role: 'OWNER' },
            { agencyId: createdAgencies[2].id, userId: allUsers[8].id, role: 'ADMIN' },
            { agencyId: createdAgencies[2].id, userId: allUsers[9].id, role: 'HOST' },
        ];

        for (const memberData of agencyMembers) {
            const existing = await agencyMemberRepo.findOne({
                where: { agencyId: memberData.agencyId, userId: memberData.userId }
            });
            if (!existing) {
                await agencyMemberRepo.save(memberData);
            }
        }
        console.log(`✅ Created agency members`);
    }

    // Seed Videos
    const videoRepo = AppDataSource.getRepository('Video');

    if (allUsers.length >= 10) {
        const videos = [
            { title: 'My First Vlog', description: 'Welcome to my channel!', url: 'https://example.com/video1.mp4', thumbnail: 'https://picsum.photos/400/300?random=1', duration: '05:30', views: 1250, category: 'Vlog', userId: allUsers[0].id },
            { title: 'Epic Gaming Moments', description: 'Best plays compilation', url: 'https://example.com/video2.mp4', thumbnail: 'https://picsum.photos/400/300?random=2', duration: '12:45', views: 3400, category: 'Gaming', userId: allUsers[1].id },
            { title: 'Cooking Tutorial', description: 'How to make pasta', url: 'https://example.com/video3.mp4', thumbnail: 'https://picsum.photos/400/300?random=3', duration: '08:20', views: 890, category: 'Food', userId: allUsers[2].id },
            { title: 'Music Cover', description: 'Singing my favorite song', url: 'https://example.com/video4.mp4', thumbnail: 'https://picsum.photos/400/300?random=4', duration: '03:45', views: 5600, category: 'Music', userId: allUsers[3].id },
            { title: 'Travel Vlog - Paris', description: 'Exploring the city of love', url: 'https://example.com/video5.mp4', thumbnail: 'https://picsum.photos/400/300?random=5', duration: '15:30', views: 2100, category: 'Travel', userId: allUsers[4].id },
            { title: 'Dance Performance', description: 'Contemporary dance routine', url: 'https://example.com/video6.mp4', thumbnail: 'https://picsum.photos/400/300?random=6', duration: '04:15', views: 4200, category: 'Dance', userId: allUsers[5].id },
            { title: 'Tech Review', description: 'Latest smartphone unboxing', url: 'https://example.com/video7.mp4', thumbnail: 'https://picsum.photos/400/300?random=7', duration: '10:00', views: 1800, category: 'Tech', userId: allUsers[6].id },
            { title: 'Fashion Haul', description: 'Summer collection 2024', url: 'https://example.com/video8.mp4', thumbnail: 'https://picsum.photos/400/300?random=8', duration: '07:50', views: 3900, category: 'Fashion', userId: allUsers[7].id },
        ];

        for (const videoData of videos) {
            await videoRepo.save(videoData);
        }
        console.log(`✅ Created ${videos.length} videos`);
    }

    // Seed Wallet Transactions
    const walletRepo = AppDataSource.getRepository('WalletTransaction');

    if (allUsers.length >= 5) {
        const transactions = [
            { type: 'RECHARGE', amount: 1000, currency: 'DIAMOND', userId: allUsers[0].id },
            { type: 'GIFT_SENT', amount: 500, currency: 'DIAMOND', userId: allUsers[0].id, relatedUserId: allUsers[1].id },
            { type: 'GIFT_RECEIVED', amount: 500, currency: 'DIAMOND', userId: allUsers[1].id, relatedUserId: allUsers[0].id },
            { type: 'DAILY_REWARD', amount: 100, currency: 'COIN', userId: allUsers[2].id },
            { type: 'COIN_GRAB', amount: 50, currency: 'COIN', userId: allUsers[3].id },
            { type: 'EXCHANGE', amount: 200, currency: 'COIN', userId: allUsers[4].id },
            { type: 'RECHARGE', amount: 5000, currency: 'DIAMOND', userId: allUsers[1].id },
            { type: 'WITHDRAW', amount: 1000, currency: 'DIAMOND', userId: allUsers[1].id },
        ];

        for (const txData of transactions) {
            await walletRepo.save(txData);
        }
        console.log(`✅ Created ${transactions.length} wallet transactions`);
    }

    // Seed Live Streams
    const liveRepo = AppDataSource.getRepository('LiveStream');

    if (allUsers.length >= 10) {
        const streams = [
            { title: 'Singing Session 🎤', hostId: allUsers[0].id, viewers: 125, status: 'LIVE', type: 'SOLO' },
            { title: 'Gaming Night 🎮', hostId: allUsers[1].id, viewers: 289, status: 'LIVE', type: 'SOLO' },
            { title: 'Party Room 🎉', hostId: allUsers[2].id, viewers: 534, status: 'LIVE', type: 'PARTY' },
            { title: 'PK Battle Arena ⚔️', hostId: allUsers[3].id, viewers: 412, status: 'LIVE', type: 'PK' },
            { title: 'Chill & Chat 💬', hostId: allUsers[4].id, viewers: 78, status: 'LIVE', type: 'SOLO' },
            { title: 'Dance Party 💃', hostId: allUsers[5].id, viewers: 356, status: 'LIVE', type: 'PARTY' },
            { title: 'Music Jam Session 🎸', hostId: allUsers[6].id, viewers: 198, status: 'LIVE', type: 'SOLO' },
            { title: 'Late Night Vibes 🌙', hostId: allUsers[7].id, viewers: 445, status: 'LIVE', type: 'PARTY' },
        ];

        for (const streamData of streams) {
            await liveRepo.save(streamData);
            console.log(`✅ Created live stream: ${streamData.title}`);
        }
    }

    console.log('\n🎉 Seeding completed successfully!');
    console.log('📊 Summary:');
    console.log(`   - Users: ${allUsers.length}`);
    console.log(`   - Gifts: ${gifts.length}`);
    console.log(`   - Messages: 10+`);
    console.log(`   - Agencies: 3`);
    console.log(`   - Videos: 8`);
    console.log(`   - Wallet Transactions: 8`);
    console.log(`   - Live Streams: 8`);
    console.log('\n🔑 Test Login: phone: 1234567890, password: 123456');

    await AppDataSource.destroy();
}

seed().catch((error) => {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
});
