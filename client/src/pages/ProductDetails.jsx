import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    // Mock data for initial render
    const product = {
        _id: id,
        name: id === '1' ? "Classic Aviator" : id === '2' ? "Midnight Chronograph" : "Premium Accessory",
        price: id === '1' ? 189 : id === '2' ? 349 : 210,
        brand: id === '1' ? "LuxeVision" : id === '2' ? "Tempo" : "Eyeiz",
        category: id === '1' ? "Glasses" : id === '2' ? "Watches" : "Glasses",
        images: [
            id === '1' ? "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800" :
                id === '2' ? "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800" :
                    "https://images.unsplash.com/photo-1511499767350-a1590fdb7301?auto=format&fit=crop&q=80&w=800"
        ],
        description: "Experience the pinnacle of urban luxury with this meticulously crafted piece. Designed for those who appreciate the finer details of modern minimalist aesthetics.",
        specs: {
            lensType: "Polarized UV400",
            frameShape: "Classic Aviator",
            material: "High-grade Metal Alloy",
            warranty: "2 Years International"
        }
    };

    return (
        <div className="container mx-auto px-4 md:px-8 py-12 pt-24">
            <button
                onClick={() => navigate(-1)}
                className="btn btn-ghost mb-8 gap-2 hover:bg-transparent hover:text-primary transition-colors"
            >
                <ArrowLeft size={18} /> BACK TO SHOP
            </button>

            <div className="flex flex-col lg:flex-row gap-16">
                {/* Image Gallery */}
                <div className="w-full lg:w-1/2">
                    <div className="bg-base-200 aspect-[4/5] overflow-hidden group relative">
                        <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>
                </div>

                {/* Product Info */}
                <div className="w-full lg:w-1/2 space-y-8">
                    <div className="space-y-2">
                        <span className="text-xs font-black tracking-[0.4em] uppercase text-primary">{product.brand}</span>
                        <h1 className="text-5xl font-black tracking-tighter uppercase">{product.name}</h1>
                        <div className="flex items-center gap-4">
                            <p className="text-3xl font-black">${product.price}</p>
                            <span className="badge badge-outline uppercase text-[10px] font-bold py-3">{product.category}</span>
                        </div>
                    </div>

                    <p className="text-lg leading-relaxed text-base-content/70">
                        {product.description}
                    </p>

                    <div className="divider"></div>

                    {/* Specs */}
                    <div className="grid grid-cols-2 gap-6 pb-4">
                        {Object.entries(product.specs).map(([key, value]) => (
                            <div key={key}>
                                <p className="text-[10px] font-black uppercase tracking-widest text-base-content/40 mb-1">{key.replace(/([A-Z])/g, ' $1')}</p>
                                <p className="font-bold">{value}</p>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <button
                            onClick={() => addToCart(product)}
                            className="btn btn-primary btn-lg rounded-none flex-grow gap-2"
                        >
                            <ShoppingCart size={20} /> ADD TO CART
                        </button>
                        <button className="btn btn-outline btn-lg rounded-none px-8">WISHLIST</button>
                    </div>

                    {/* Features */}
                    <div className="grid grid-cols-3 gap-4 pt-8">
                        <div className="flex flex-col items-center text-center p-4 bg-base-200 rounded-none">
                            <Truck size={24} className="mb-2 text-primary" />
                            <span className="text-[10px] font-black tracking-tighter uppercase leading-none">Global <br /> Shipping</span>
                        </div>
                        <div className="flex flex-col items-center text-center p-4 bg-base-200 rounded-none">
                            <ShieldCheck size={24} className="mb-2 text-primary" />
                            <span className="text-[10px] font-black tracking-tighter uppercase leading-none">2 Year <br /> Warranty</span>
                        </div>
                        <div className="flex flex-col items-center text-center p-4 bg-base-200 rounded-none">
                            <RotateCcw size={24} className="mb-2 text-primary" />
                            <span className="text-[10px] font-black tracking-tighter uppercase leading-none">30 Day <br /> Returns</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
