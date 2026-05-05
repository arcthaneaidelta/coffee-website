import React, { useState } from "react";
import { useCart } from "../contexts/CartContext";
import Button from "../layouts/Button";
import { BsDash, BsPlus, BsTrash3 } from "react-icons/bs";

const Cart = () => {
  const { cartItems, totalItems, totalAmount, removeFromCart, updateQty, clearCart } = useCart();
  const [showReceipt, setShowReceipt] = useState(false);

  const taxRate = 0.08;
  const subtotal = totalAmount;
  const tax = subtotal * taxRate;
  const grandTotal = subtotal + tax;

  if (totalItems === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center px-5 lg:px-32 pt-24 bg-backgroundColor">
        <h1 className="font-semibold text-4xl mb-8 text-center">Your Cart is Empty</h1>
        <button 
          onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}
          className="px-8 py-2 border-2 border-[#AB6B2E] bg-[#FFDCAB] hover:text-[#AB6B2E] transition-all rounded-lg text-lg font-medium"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-5 lg:px-32 pt-24 bg-backgroundColor">
      <h1 className="font-semibold text-4xl text-center mb-12">Shopping Cart</h1>
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          {cartItems.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-lg shadow-lg flex gap-6">
              <img src={item.img} alt={item.title} className="w-24 h-24 object-cover rounded-lg flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-semibold text-xl mb-2">{item.title}</h3>
                <p className="text-lg font-semibold text-brightColor mb-4">{item.price}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 p-2 border border-gray-300 rounded-lg">
                    <button 
                      onClick={() => updateQty(item.id, item.qty - 1)}
                      className="p-2 hover:bg-gray-100 rounded transition-all"
                    >
                      <BsDash />
                    </button>
                    <span className="font-bold text-lg min-w-[2rem] text-center">{item.qty}</span>
                    <button 
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className="p-2 hover:bg-gray-100 rounded transition-all"
                    >
                      <BsPlus />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-all"
                  >
                    <BsTrash3 size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-6 text-center">Order Summary</h2>
          <div className="space-y-4 text-lg mb-8">
            <div className="flex justify-between">
              <span>Subtotal ({totalItems} items):</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
          </div>
          <div className="space-y-2 mb-8">
            <Button title="Clear Cart" onClick={clearCart} />
            <Button title="Generate Receipt" onClick={() => setShowReceipt(true)} />
          </div>
        </div>
      </div>

      {showReceipt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-3xl font-bold">CafePulse Receipt</h2>
              <button 
                onClick={() => setShowReceipt(false)}
                className="text-3xl hover:text-brightColor transition-all"
              >
                ×
              </button>
            </div>
            <div className="space-y-3 mb-8">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between py-1 border-b border-gray-200">
                  <span>{item.title} (x{item.qty})</span>
                  <span>${(parseFloat(item.price.slice(1)) * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-4 space-y-2 mb-6 text-lg">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (8%):</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-2xl text-brightColor">
                <span>Grand Total:</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t">
              <Button title="Print Receipt" onClick={() => window.print()} />
              <Button title="Close" onClick={() => setShowReceipt(false)} />
            </div>
            <p className="text-center text-sm text-gray-500 mt-4">Thank you for shopping with CafePulse! ☕</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

