const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true, enum: ['Glasses', 'Watches', 'Accessories'] },
    brand: { type: String, required: true },
    images: [{ type: String }],
    stock: { type: Number, default: 0 },
    tags: [{ type: String }],
    specs: {
        lensType: String,
        frameShape: String,
        waterResistance: String,
        movement: String,
        material: String
    },
    featured: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
