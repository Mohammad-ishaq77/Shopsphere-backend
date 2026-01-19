// seeder.js
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const connectDB = require('./config/db');

connectDB();

const seedData = async () => {
    try {
        // Clear existing data
        await User.deleteMany();
        await Product.deleteMany();

        // Add Sample Products
        await Product.insertMany([
            {
                name: 'Wireless Headphones',
                price: 99.99,
                description: 'High-quality noise-canceling headphones',
                category: 'Electronics',
                image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e',
                stock: 10
            },
            {
                name: 'Smart Watch',
                price: 199.99,
                description: 'Feature-rich smartwatch with heart rate monitor',
                category: 'Electronics',
                image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
                stock: 5
            }
        ]);

        console.log('Data Seeded Successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedData();