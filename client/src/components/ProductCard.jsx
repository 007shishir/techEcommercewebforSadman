import React from 'react';
import { ShoppingCart, Eye } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const navigate = useNavigate();

    return (
        <div className="card bg-base-100 shadow-xl group overflow-hidden transition-all duration-300 hover:shadow-2xl rounded-none">
            <figure className="relative overflow-hidden aspect-[4/5] bg-base-200">
                <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            addToCart(product);
                        }}
                        className="btn btn-circle btn-primary shadow-lg rounded-none"
                    >
                        <ShoppingCart size={20} />
                    </button>
                    <Link
                        to={`/product/${product._id}`}
                        className="btn btn-circle btn-secondary shadow-lg rounded-none"
                    >
                        <Eye size={20} />
                    </Link>
                </div>
                {product.featured && (
                    <div className="absolute top-4 left-4">
                        <span className="badge badge-primary font-bold px-3 py-3 rounded-none text-[10px]">FEATURED</span>
                    </div>
                )}
            </figure>
            <div
                className="card-body p-6 cursor-pointer"
                onClick={() => navigate(`/product/${product._id}`)}
            >
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-base-content/40 leading-none mb-1">{product.brand}</div>
                <h2 className="card-title text-sm font-black uppercase tracking-tighter">{product.name}</h2>
                <div className="flex justify-between items-center mt-4">
                    <span className="text-xl font-black tracking-tighter">${product.price}</span>
                    <span className="text-[10px] uppercase font-bold tracking-widest opacity-30">{product.category}</span>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
