import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import Category from './pages/Category'

import { CartProvider } from './context/CartContext'

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-base-100 flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/category/:categoryName" element={<Category />} />
            </Routes>
          </main>
          <footer className="footer footer-center p-10 bg-base-200 text-base-content rounded mt-auto border-t">
            <div className="grid grid-flow-col gap-6 font-bold uppercase tracking-widest text-xs">
              <a className="link link-hover">About us</a>
              <a className="link link-hover">Contact</a>
              <a className="link link-hover">Privacy Policy</a>
              <a className="link link-hover">Shipping</a>
            </div>
            <div>
              <div className="grid grid-flow-col gap-4">
                <span className="text-2xl font-black tracking-tighter">LUXE.</span>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium">© 2026 LUXE PREMIUM E-COMMERCE. ALL RIGHTS RESERVED.</p>
            </div>
          </footer>
          <Toaster position="bottom-right" />
        </div>
      </Router>
    </CartProvider>
  )
}

export default App
