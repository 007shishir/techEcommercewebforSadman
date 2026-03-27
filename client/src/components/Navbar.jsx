import React from 'react';
import { ShoppingBag, Search, User, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { totalItems } = useCart();

    return (
        <div className="navbar bg-base-100 shadow-sm px-4 md:px-8 sticky top-0 z-50 glass-effect">
            <div className="navbar-start">
                <div className="dropdown">
                    <label tabIndex={0} className="btn btn-ghost lg:hidden">
                        <Menu size={24} />
                    </label>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 uppercase font-bold text-[10px] tracking-widest bg-base-100">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/category/glasses">Glasses</Link></li>
                        <li><Link to="/category/watches">Watches</Link></li>
                        <li><Link to="/category/fashion">Fashion</Link></li>
                    </ul>
                </div>
                <Link to="/" className="text-2xl font-bold tracking-tighter uppercase cursor-pointer">Luxe.</Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 font-black uppercase text-[10px] tracking-widest gap-4">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/category/glasses" className="hover:text-primary transition-colors p-2">Glasses</Link></li>
                    <li><Link to="/category/watches" className="hover:text-primary transition-colors p-2">Watches</Link></li>
                    <li><Link to="/category/fashion" className="hover:text-primary transition-colors p-2">Fashion</Link></li>
                </ul>
            </div>
            <div className="navbar-end gap-2">
                <button className="btn btn-ghost btn-circle">
                    <Search size={20} />
                </button>
                <button className="btn btn-ghost btn-circle">
                    <div className="indicator">
                        <ShoppingBag size={20} />
                        <span className="badge badge-sm indicator-item badge-primary font-bold">{totalItems}</span>
                    </div>
                </button>
                <div className="dropdown dropdown-end">
                    <label tabIndex={0} className="btn btn-ghost btn-circle">
                        <User size={20} />
                    </label>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                        <li><a>Profile</a></li>
                        <li><a>Orders</a></li>
                        <li><a>Logout</a></li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
