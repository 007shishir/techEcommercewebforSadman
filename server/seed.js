const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const products = [
    {
        name: "Classic Aviator",
        description: "Timeless aviator sunglasses with polarized lenses and gold-tone frames.",
        price: 189,
        category: "Glasses",
        brand: "LuxeVision",
        images: ["https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800"],
        stock: 50,
        tags: ["classic", "aviator", "polarized"],
        specs: { lensType: "Polarized", frameShape: "Aviator", material: "Metal" },
        featured: true
    },
    {
        name: "Midnight Chronograph",
        description: "Sleek black stainless steel watch with a minimalist chronograph dial.",
        price: 349,
        category: "Watches",
        brand: "Tempo",
        images: ["https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800"],
        stock: 25,
        tags: ["luxury", "watch", "black"],
        specs: { waterResistance: "50m", movement: "Quartz", material: "Stainless Steel" },
        featured: true
    },
    {
        name: "Leather Minimalist Wallet",
        description: "Premium full-grain leather wallet with a slim profile.",
        price: 75,
        category: "Accessories",
        brand: "Gentry",
        images: ["https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800"],
        stock: 100,
        tags: ["leather", "wallet", "slim"],
        specs: { material: "Full-grain Leather" },
        featured: false
    }
];

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/premium-ecommerce')
    .then(async () => {
        console.log('Connected to MongoDB for seeding...');
        await Product.deleteMany();
        await Product.insertMany(products);
        console.log('Database seeded with sample products');
        process.exit();
    })
    .catch(err => {
        console.error('Seeding error:', err);
        process.exit(1);
    });
