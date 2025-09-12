import React from "react";
import { CartStore } from "../state/store";
import { Button } from "@material-tailwind/react";

export default function Cart({ onClose }) {
  const cart = CartStore.useState(s => s.cart);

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

  const handleCheckout = () => {
    console.log("checkout")
    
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
    <div className="fixed top-0 right-0 w-full max-w-md h-full bg-white shadow-2xl z-50 flex flex-col">
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="text-xl font-bold">Your Cart</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-black">✕</button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {cart.length === 0 ? (
          <div className="text-center text-gray-500">Cart is empty</div>
        ) : (
          cart.map(item => (
            <div key={item.id} className="flex items-center gap-4 border-b pb-3">
              <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
              <div className="flex-1">
                <div className="font-semibold">{item.name}</div>
                <div className="text-blue-800 font-bold">₦{item.price}</div>
                <div className="flex items-center gap-2 mt-1">
                  <button onClick={() => handleQuantity(item.id, -1)} className="px-2 py-1 bg-gray-200 rounded">-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleQuantity(item.id, 1)} className="px-2 py-1 bg-gray-200 rounded">+</button>
                </div>
              </div>
              <button onClick={() => handleRemove(item.id)} className="text-red-500 hover:text-red-700">Remove</button>
            </div>
          ))
        )}
      </div>
      <div className="p-4 border-t">
        <div className="flex justify-between font-bold text-lg mb-4">
          <span>Total:</span>
          <span>₦{total.toLocaleString()}</span>
        </div>
        <Button
          onClick={handleCheckout}
          className="w-full bg-blue-800 text-white py-3 rounded-lg mt-4"
        >
          Checkout
        </Button>
      </div>
    </div>
  );
}