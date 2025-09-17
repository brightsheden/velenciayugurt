import { Button } from "@material-tailwind/react";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Footer from "../components/Footer";
import { CartStore } from "../state/store";
import Cart from "../components/Cart";
import { FaBagShopping } from "react-icons/fa6";

const products = [
  {
    id: 1,
    name: "Traditional Plain",
    category: "Traditional",
    description: "Authentic Greek yogurt made with traditional methods",
    image:
      "https://images.unsplash.com/photo-1669170882518-9f82b69db305?q=80&w=1150&auto=format&fit=crop&ixlib=rb-4.1.0",
    price: 1500,
  },
  {
    id: 2,
    name: "Honey & Vanilla",
    category: "Flavored",
    description: "Creamy yogurt with Mediterranean honey and vanilla",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop",
    price: 2000,
  },
  {
    id: 3,
    name: "Mediterranean Blend",
    category: "Special Edition",
    description: "Limited edition with figs, almonds and olive oil",
    image:
      "https://plus.unsplash.com/premium_photo-1666920429649-7562049bb713?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    price: 2500,
  },
];

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);

  if (!product) return <div className="p-6 text-center">Product not found</div>;

  const handleOrder = () => {
    const total = product.price * quantity;
    const message = `Hello! I want to order:\n\nProduct: ${product.name}\nPrice: ₦${product.price}\nQuantity: ${quantity}\nTotal: ₦${total}\n\nDescription: ${product.description}`;
    const whatsappUrl = `https://wa.me/+2349083551998?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleAddToCart = () => {
    CartStore.update(s => {
      const existing = s.cart.find(item => item.id === product.id);
      if (existing) {
        s.cart = s.cart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        s.cart = [...s.cart, { ...product, quantity }];
      }
    });
    setCartOpen(true);
  };

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-md sticky top-0 z-10 ">
        <div className="flex justify-between items-center px-4 py-3 container mx-auto">
      <div className="flex items-center gap-3  ">
          <button onClick={() => navigate(-1)}>
            <ArrowLeft className="text-gray-700 w-6 h-6" />
          </button>
          <h2 className="font-semibold text-lg md:text-xl">Product Details</h2>
        </div>
        <Link to="/cart" >
         <button className="ml-4 relative">
                      <span className="material-icons text-blue-800 text-2xl flex items-center"><FaBagShopping/></span>
                      <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2 text-xs">
                        {CartStore.useState(s => s.cart.length)}
                      </span>
                    </button>
        </Link>

        </div>
        
        
      </div>

      {/* Main Content */}
      <div className="flex-1 container mx-auto my-8 flex flex-col md:flex-row gap-8 p-4">
        {/* Product Image */}
        <div className="w-full md:w-1/2">
          <img
            className="object-cover w-full h-72 md:h-[500px] rounded-xl"
            src={product.image}
            alt={product.name}
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-between w-full md:w-1/2 space-y-5">
          <div>
            <h2 className="font-bold text-2xl md:text-4xl">{product.name}</h2>
            <p className="text-base md:text-lg text-gray-600 mt-2">
              {product.description}
            </p>
            <span className="block font-bold text-2xl md:text-3xl mt-4">
              ₦{product.price.toLocaleString()}
            </span>
          </div>

          {/* Quantity & Order */}
          <div className="bg-white p-4 rounded-lg shadow-sm space-y-4">
            <h3 className="text-lg font-semibold">Quantity</h3>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-bold text-lg hover:bg-gray-300"
              >
                -
              </button>
              <span className="text-xl font-bold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-bold text-lg hover:bg-gray-300"
              >
                +
              </button>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleOrder}
                className="w-full bg-blue-800 text-white py-3 text-sm md:text-base rounded-lg"
              >
                Order VIA WHATSAPP – ₦
                {(product.price * quantity).toLocaleString()}
              </Button>
              <Button
                onClick={handleAddToCart}
                className="w-full bg-green-600 text-white py-3 text-sm md:text-base rounded-lg"
              >
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      {cartOpen && <Cart onClose={() => setCartOpen(false)} />}
    </div>
  );
};

export default ProductDetails;