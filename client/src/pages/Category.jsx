import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProductList from '../components/ProductList';

const Category = () => {
    const { categoryName } = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Mock data for initial render
    const allProducts = [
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
        },
        {
            _id: '4',
            name: "Classic Fedora",
            price: 125,
            brand: "Gentry",
            category: "Fashion",
            images: ["https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&q=80&w=800"],
            featured: false
        },
        {
            _id: '5',
            name: "Minimalist Watch",
            price: 299,
            brand: "Tempo",
            category: "Watches",
            images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800"],
            featured: false
        }
    ];

    useEffect(() => {
        setLoading(true);
        const filtered = allProducts.filter(p => p.category.toLowerCase() === categoryName.toLowerCase());
        setProducts(filtered);
        setLoading(false);
    }, [categoryName]);

    return (
        <div className="container mx-auto px-4 md:px-8 py-12 pt-24">
            <div className="flex flex-col md:flex-row justify-between items-baseline mb-12 gap-4">
                <div>
                    <h1 className="text-5xl font-black uppercase tracking-tighter mb-2">{categoryName}</h1>
                    <p className="text-base-content/50 font-bold text-xs tracking-widest uppercase">Explore our curated {categoryName} collection</p>
                </div>
                <div className="flex gap-4">
                    <select className="select select-bordered select-sm rounded-none border-base-content/10 font-bold uppercase text-[10px]">
                        <option disabled selected>Sort BY</option>
                        <option>Price: Low to High</option>
                        <option>Price: High to Low</option>
                        <option>Newest</option>
                    </select>
                </div>
            </div>

            <ProductList products={products} loading={loading} />

            {products.length === 0 && !loading && (
                <div className="py-32 text-center bg-base-200 mt-8 group cursor-pointer overflow-hidden">
                    <h2 className="text-2xl font-black opacity-30 uppercase tracking-tighter">No items found in {categoryName}</h2>
                    <p className="text-xs font-bold opacity-30 uppercase tracking-widest mt-2">More items coming soon</p>
                </div>
            )}
        </div>
    );
};

export default Category;
