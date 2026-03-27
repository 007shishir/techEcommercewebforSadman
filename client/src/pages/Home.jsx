import React from 'react';
import { Link } from 'react-router-dom';
import ProductList from '../components/ProductList';

const Home = () => {
    // Mock data for initial render
    const featuredProducts = [
        {
            _id: '1',
            name: "Classic Aviator",
            price: 189,
            brand: "LuxeVision",
            category: "Glasses",
            images: ["https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800"],
            featured: true
        },
        {
            _id: '2',
            name: "Midnight Chronograph",
            price: 349,
            brand: "Tempo",
            category: "Watches",
            images: ["https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800"],
            featured: true
        },
        {
            _id: '3',
            name: "Gold Rimmed Specs",
            price: 210,
            brand: "Eyeiz",
            category: "Glasses",
            images: ["https://images.unsplash.com/photo-1511499767350-a1590fdb7301?auto=format&fit=crop&q=80&w=800"],
            featured: true
        }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1920"
                        className="w-full h-full object-cover opacity-80"
                        alt="Hero Background"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
                </div>

                <div className="container mx-auto px-8 relative z-10 text-white">
                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 animate-fade-in">
                        TIMELESS <br /> ELEGANCE.
                    </h1>
                    <p className="text-xl max-w-md mb-8 text-white/90">
                        Define your style with our curated collection of premium eyewear and luxury watches.
                    </p>
                    <div className="flex gap-4">
                        <button className="btn btn-primary btn-lg rounded-none px-12">SHOP COLLECTION</button>
                        <button className="btn btn-outline btn-lg rounded-none px-12 text-white border-white hover:bg-white hover:text-black">OUR STORY</button>
                    </div>
                </div>
            </section>

            {/* Categories Grid */}
            <section className="py-20 container mx-auto px-8">
                <h2 className="text-4xl font-black mb-12 tracking-tighter uppercase">Featured Collections</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {['Glasses', 'Watches', 'Fashion'].map((cat, i) => (
                        <Link
                            to={`/category/${cat.toLowerCase()}`}
                            key={cat}
                            className="relative h-[500px] group cursor-pointer overflow-hidden bg-base-300"
                        >
                            <img
                                src={i === 0 ? "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&q=80&w=800" : i === 1 ? "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800" : "https://images.unsplash.com/photo-1614165939097-4411ba98f1b3?auto=format&fit=crop&q=80&w=800"}
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                                alt={cat}
                            />
                            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500 flex flex-col items-center justify-end p-12">
                                <h3 className="text-3xl font-bold text-white mb-2 uppercase tracking-tighter">{cat}</h3>
                                <span className="text-white border-b-2 border-white font-bold tracking-widest text-[10px] hover:pb-1 transition-all uppercase">DISCOVER</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-20 bg-base-200">
                <div className="container mx-auto px-8">
                    <div className="flex justify-between items-end mb-12">
                        <h2 className="text-4xl font-black tracking-tighter uppercase">New Arrivals</h2>
                        <button className="btn btn-link no-underline text-base-content font-bold">VIEW ALL</button>
                    </div>
                    <ProductList products={featuredProducts} loading={false} />
                </div>
            </section>

            {/* Brand Story */}
            <section className="py-32 container mx-auto px-8 flex flex-col md:flex-row items-center gap-16">
                <div className="w-full md:w-1/2">
                    <img
                        src="https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?auto=format&fit=crop&q=80&w=1200"
                        className="w-full h-[600px] object-cover shadow-2xl"
                        alt="Brand Story"
                    />
                </div>
                <div className="w-full md:w-1/2 space-y-6">
                    <span className="text-xs font-black tracking-[0.5em] uppercase text-primary">Our Legacy</span>
                    <h2 className="text-5xl font-black tracking-tighter">CRAFTED FOR THE MODERN ICON.</h2>
                    <p className="text-lg leading-relaxed text-base-content/80">
                        Founded in the heart of the urban jungle, Luxe was born from a desire to merge traditional craftsmanship with contemporary minimalism. Every piece in our collection is a testament to the detail-oriented storytelling of our artisans.
                    </p>
                    <p className="text-lg leading-relaxed text-base-content/80">
                        We don't just sell accessories; we curate identities. Our glasses are designed to frame your perspective, and our watches are built to measure your moments of greatness.
                    </p>
                    <button className="btn btn-outline btn-lg mt-4 px-12 rounded-none">READ THE LUXE STORY</button>
                </div>
            </section>
        </div>
    );
};

export default Home;
