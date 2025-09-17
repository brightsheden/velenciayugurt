import React, { useState } from "react";
import { CartStore } from "../state/store";
import { Button } from "@material-tailwind/react";
import { useNavigate } from "react-router-dom";

export default function Cart({ onClose }) {
  const cart = CartStore.useState(s => s.cart);
  const navigate = useNavigate()
  const handleBack = ()=>{
    navigate(-1)
  }

  const handleRemove = (id) => {
    CartStore.update(s => {
      s.cart = s.cart.filter(item => item.id !== id);
    });
  };

  const handleQuantity = (id, delta) => {
    CartStore.update(s => {
      s.cart = s.cart.map(item =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      );
    });
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    let message = "Hello! I want to order:\n\n";
    let total = 0;
    cart.forEach(item => {
      message += `Product: ${item.name}\nPrice: ₦${item.price}\nQuantity: ${item.quantity}\nTotal: ₦${item.price * item.quantity}\n\n`;
      total += item.price * item.quantity;
    });
    message += `Grand Total: ₦${total}`;
    const whatsappUrl = `https://wa.me/+2349083551998?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={handleBack}
              className="text-gray-600 hover:text-gray-800 transition-colors p-1"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h2 className="text-2xl font-bold text-gray-900">Shopping Cart</h2>
          </div>
          {cart.length > 0 && (
            <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
              {itemCount} {itemCount === 1 ? 'item' : 'items'}
            </div>
          )}
        </div>
      </div>

      {/* Cart Content */}
      <div className="flex-1 overflow-y-auto">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-12">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 11-4 0v-6m4 0V9a2 2 0 10-4 0v4.01" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Your cart is empty</h3>
            <p className="text-gray-500 mb-6">Start shopping to add items to your cart</p>
            <Button 
              onClick={onClose}
              className="bg-blue-800 hover:bg-blue-900 px-6 py-2 rounded-lg transition-colors"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {cart.map(item => (
              <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-20 h-20 object-cover rounded-lg border border-gray-200" 
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-lg leading-tight mb-1">
                      {item.name}
                    </h3>
                    <div className="text-blue-800 font-bold text-lg mb-3">
                      ₦{item.price.toLocaleString()}
                    </div>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                        <button 
                          onClick={() => handleQuantity(item.id, -1)} 
                          className="px-3 py-2 bg-gray-50 hover:bg-gray-100 transition-colors border-r border-gray-300 text-gray-600 font-medium"
                          disabled={item.quantity <= 1}
                        >
                          −
                        </button>
                        <span className="px-4 py-2 bg-white font-semibold min-w-[50px] text-center">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => handleQuantity(item.id, 1)} 
                          className="px-3 py-2 bg-gray-50 hover:bg-gray-100 transition-colors border-l border-gray-300 text-gray-600 font-medium"
                        >
                          +
                        </button>
                      </div>
                      
                      <div className="text-sm text-gray-600 ml-2">
                        Subtotal: <span className="font-semibold text-gray-900">₦{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button 
                    onClick={() => handleRemove(item.id)} 
                    className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-red-50"
                    title="Remove item"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Checkout Footer */}
      {cart.length > 0 && (
        <div className="bg-white border-t shadow-lg p-4">
          <div className="space-y-4">
            {/* Total Section */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                <span>Items ({itemCount})</span>
                <span>₦{total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-lg font-bold text-gray-900 border-t border-gray-200 pt-2">
                <span>Total</span>
                <span className="text-blue-800">₦{total.toLocaleString()}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <Button
              onClick={handleCheckout}
              className="w-full bg-gradient-to-r from-blue-800 to-blue-700 hover:from-blue-900 hover:to-blue-800 text-white py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 11-4 0v-6m4 0V9a2 2 0 10-4 0v4.01" />
              </svg>
              Proceed to Checkout
            </Button>
            
            <button 
              onClick={onClose}
              className="w-full text-gray-600 hover:text-gray-800 py-2 text-sm font-medium transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}