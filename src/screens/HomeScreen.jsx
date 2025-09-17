import React, { useState } from 'react';
import { Menu, X, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import Footer from '../components/Footer';
import { Link, useNavigate } from 'react-router-dom';
import { CartStore } from '../state/store';
import Cart from '../components/Cart';
import { FaBagShopping } from 'react-icons/fa6';

const HomeScreen = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false); 

  const navigate = useNavigate()
  const handleNavigate = ()=>{
    navigate("/cart")
  }

const products = [
  {
    id: 1,
    name: "Traditional Plain",
    category: "Traditional",
    description: "Authentic Greek yogurt made with traditional methods",
    image: "https://images.unsplash.com/photo-1669170882518-9f82b69db305?q=80&w=1150&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    price: 1500
  },
  {
    id: 2,
    name: "Honey & Vanilla",
    category: "Flavored", 
    description: "Creamy yogurt with Mediterranean honey and vanilla",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop",
    price: 2000
  },
  {
    id: 3,
    name: "Mediterranean Blend",
    category: "Special Edition",
    description: "Limited edition with figs, almonds and olive oil",
    image: "https://plus.unsplash.com/premium_photo-1666920429649-7562049bb713?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    price: 2500
  }
];

  const handleAddToCart = (product) => {
    CartStore.update(s => {
      const existing = s.cart.find(item => item.id === product.id);
      if (existing) {
        s.cart = s.cart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        s.cart = [...s.cart, { ...product, quantity: 1 }];
      }
    });
    setCartOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header & Navigation */}
      <header className="fixed w-full top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="text-2xl font-bold text-blue-800" style={{fontFamily: 'Playfair Display, serif'}}>
              Valencia Greek Yogurt
            </div>
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-800 transition-colors">Home</a>
              <a href="#products" className="text-gray-700 hover:text-blue-800 transition-colors">Products</a>
              <a href="#about" className="text-gray-700 hover:text-blue-800 transition-colors">About Us</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-800 transition-colors">Contact</a>
            </div>
            {/* Cart Button */}
            <button className="ml-4 relative" onClick={() => handleNavigate()}>
              <span className="material-icons text-blue-800 text-2xl flex items-center"><FaBagShopping/></span>
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2 text-xs">
                {CartStore.useState(s => s.cart.length)}
              </span>
            </button>
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-blue-800"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-gray-200">
              <div className="flex flex-col space-y-4 pt-4">
                <a href="#home" className="text-gray-700 hover:text-blue-800 transition-colors">Home</a>
                <a href="#products" className="text-gray-700 hover:text-blue-800 transition-colors">Products</a>
                <a href="#about" className="text-gray-700 hover:text-blue-800 transition-colors">About Us</a>
                <a href="#contact" className="text-gray-700 hover:text-blue-800 transition-colors">Contact</a>
              </div>
            </div>
          )}
        </nav>
      </header>
      {/* Hero Section */}
      <section
  id="home"
  className="relative h-screen flex items-center justify-center"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1669170882518-9f82b69db305?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.1.0')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Black Overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80"></div>

  {/* Content */}
  <div className="relative text-center px-6 sm:px-8 max-w-4xl mx-auto z-10">
    <h1
      className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-md tracking-tight"
      style={{ fontFamily: "Playfair Display, serif" }}
    >
      Valencia Greek Yogurt
    </h1>

    <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed font-light">
      Crafted with{" "}
      <span className="font-semibold text-blue-300">Mediterranean tradition</span>, 
      made with passion for authentic taste and{" "}
      <span className="italic">premium quality</span>.
    </p>

    <div className="flex justify-center">
      <a
        href="#products"
        className="bg-blue-800 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 shadow-xl"
      >
        Discover Our Products
      </a>
    </div>
  </div>
</section>


      {/* Product Showcase */}
      <section id="products" className="py-20 bg-blue-50/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-blue-800 mb-4" style={{fontFamily: 'Playfair Display, serif'}}>
              Our Products
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our range of authentic Greek yogurts, each crafted with care and Mediterranean tradition
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {products.map((product) => (
              <div 
                key={product.id}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="text-sm text-blue-600 font-semibold mb-2">
                    {product.category}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3" style={{fontFamily: 'Playfair Display, serif'}}>
                    {product.name}
                  </h3>
                  <p className="text-gray-600 mb-2">
                    {product.description}
                  </p>
                  <div className="text-lg font-bold text-blue-800 mb-4">₦{product.price}</div>
                  <div className="flex gap-2">
                    <Link to={`/product/${product.id}`} className="flex-1">
                      <button
                        className="bg-blue-800 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors w-full"
                      >
                        Buy Now
                      </button>
                    </Link>
                    <button
                      className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors w-full"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Footer */}
      <Footer/>
      {/* {cartOpen && <Cart onClose={() => setCartOpen(false)} />} */}
    </div>
  );
};

export default HomeScreen;