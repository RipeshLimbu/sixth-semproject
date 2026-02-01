const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
require('dotenv').config();

// Seed data
const seedUsers = [
    {
        name: 'Admin User',
        email: 'admin@hostelhub.com',
        password: 'admin123',
        role: 'admin',
        gender: null,
        college: null
    },
    {
        name: 'John Admin',
        email: 'john.admin@hostelhub.com',
        password: 'john123',
        role: 'admin',
        gender: 'Male',
        college: null
    },
    {
        name: 'Student One',
        email: 'student1@hostelhub.com',
        password: 'student123',
        role: 'student',
        gender: 'Male',
        college: 'ABC University'
    },
    {
        name: 'Student Two',
        email: 'student2@hostelhub.com',
        password: 'student123',
        role: 'student',
        gender: 'Female',
        college: 'XYZ College'
    },
    {
        name: 'Rahul Kumar',
        email: 'rahul@hostelhub.com',
        password: 'rahul123',
        role: 'student',
        gender: 'Male',
        college: 'Tech Institute'
    },
    {
        name: 'Priya Sharma',
        email: 'priya@hostelhub.com',
        password: 'priya123',
        role: 'student',
        gender: 'Female',
        college: 'Engineering College'
    }
];

const seedHostels = [
    {
        admin_email: 'admin@hostelhub.com',
        name: 'Sunrise Hostel',
        location: '123 Main Street, City Center',
        description: 'A comfortable hostel with modern amenities for students.',
        curfew_time: '10:00 PM',
        visitor_rules: 'Visitors allowed from 9 AM to 6 PM only. Must register at reception.',
        food_policy: 'Three meals included. Vegetarian and non-vegetarian options available.',
        refund_policy: '50% refund if cancelled 30 days before. No refund within 30 days.',
        amenities: { wifi: true, laundry: true, food: true, study_room: true, parking: false }
    },
    {
        admin_email: 'john.admin@hostelhub.com',
        name: 'Green Valley Hostel',
        location: '456 Park Avenue, Suburb Area',
        description: 'Peaceful hostel surrounded by greenery, perfect for focused study.',
        curfew_time: '11:00 PM',
        visitor_rules: 'No overnight visitors. Day visitors must leave by 8 PM.',
        food_policy: 'Breakfast and dinner included. Lunch available at extra cost.',
        refund_policy: 'Full refund if cancelled 45 days before. 25% refund within 45 days.',
        amenities: { wifi: true, laundry: false, food: true, study_room: true, parking: true }
    }
];

const seedRooms = [
    { hostel_name: 'Sunrise Hostel', room_number: '101', price: 5000, capacity: 2 },
    { hostel_name: 'Sunrise Hostel', room_number: '102', price: 5000, capacity: 2 },
    { hostel_name: 'Sunrise Hostel', room_number: '103', price: 6000, capacity: 1 },
    { hostel_name: 'Sunrise Hostel', room_number: '201', price: 4500, capacity: 3 },
    { hostel_name: 'Sunrise Hostel', room_number: '202', price: 4500, capacity: 3 },
    { hostel_name: 'Green Valley Hostel', room_number: 'A1', price: 5500, capacity: 2 },
    { hostel_name: 'Green Valley Hostel', room_number: 'A2', price: 5500, capacity: 2 },
    { hostel_name: 'Green Valley Hostel', room_number: 'B1', price: 7000, capacity: 1 },
    { hostel_name: 'Green Valley Hostel', room_number: 'B2', price: 4000, capacity: 4 }
];

// Seed function
const seedDatabase = async () => {
    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.HOST || 'localhost',
            user: process.env.USER || 'root',
            password: process.env.PASSWORD || 'root',
            database: process.env.DATABASE || 'hostel_hub'
        });

        console.log('Connected to database for seeding...');

        // Clear existing data
        console.log('Clearing existing data...');
        await connection.query('SET FOREIGN_KEY_CHECKS = 0');
        await connection.query('TRUNCATE TABLE likes');
        await connection.query('TRUNCATE TABLE payments');
        await connection.query('TRUNCATE TABLE documents');
        await connection.query('TRUNCATE TABLE bookings');
        await connection.query('TRUNCATE TABLE room_occupants');
        await connection.query('TRUNCATE TABLE rooms');
        await connection.query('TRUNCATE TABLE amenities');
        await connection.query('TRUNCATE TABLE hostels');
        await connection.query('TRUNCATE TABLE users');
        await connection.query('SET FOREIGN_KEY_CHECKS = 1');

        // Seed users
        console.log('Seeding users...');
        for (const user of seedUsers) {
            const hashedPassword = await bcrypt.hash(user.password, 10);
            await connection.query(
                'INSERT INTO users (name, email, password, role, gender, college) VALUES (?, ?, ?, ?, ?, ?)',
                [user.name, user.email, hashedPassword, user.role, user.gender, user.college]
            );
        }
        console.log(`Seeded ${seedUsers.length} users`);

        // Seed hostels
        console.log('Seeding hostels...');
        for (const hostel of seedHostels) {
            // Get admin ID
            const [admins] = await connection.query(
                'SELECT id FROM users WHERE email = ?',
                [hostel.admin_email]
            );
            
            if (admins.length === 0) continue;
            
            const adminId = admins[0].id;
            
            // Insert hostel
            const [hostelResult] = await connection.query(
                `INSERT INTO hostels (admin_id, name, location, description, curfew_time, visitor_rules, food_policy, refund_policy) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [adminId, hostel.name, hostel.location, hostel.description, hostel.curfew_time, 
                 hostel.visitor_rules, hostel.food_policy, hostel.refund_policy]
            );
            
            // Insert amenities
            await connection.query(
                `INSERT INTO amenities (hostel_id, wifi, laundry, food, study_room, parking) 
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [hostelResult.insertId, hostel.amenities.wifi, hostel.amenities.laundry, 
                 hostel.amenities.food, hostel.amenities.study_room, hostel.amenities.parking]
            );
        }
        console.log(`Seeded ${seedHostels.length} hostels`);

        // Seed rooms
        console.log('Seeding rooms...');
        for (const room of seedRooms) {
            const [hostels] = await connection.query(
                'SELECT id FROM hostels WHERE name = ?',
                [room.hostel_name]
            );
            
            if (hostels.length === 0) continue;
            
            await connection.query(
                'INSERT INTO rooms (hostel_id, room_number, price, capacity) VALUES (?, ?, ?, ?)',
                [hostels[0].id, room.room_number, room.price, room.capacity]
            );
        }
        console.log(`Seeded ${seedRooms.length} rooms`);

        console.log('\nSeeding completed successfully!');
        console.log('\n--- Login Credentials ---');
        console.log('See docs/login.md for all credentials');

    } catch (error) {
        console.error('Seeding failed:', error.message);
        throw error;
    } finally {
        if (connection) {
            await connection.end();
        }
    }
};

// Run if called directly
if (require.main === module) {
    seedDatabase()
        .then(() => {
            console.log('Seed script completed');
            process.exit(0);
        })
        .catch((err) => {
            console.error('Seed script failed:', err);
            process.exit(1);
        });
}

module.exports = { seedDatabase };
