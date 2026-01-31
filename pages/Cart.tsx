
import React from 'react';
import { Link } from 'react-router-dom';
import { CartItem } from '../types';

interface CartProps {
  cart: CartItem[];
  onUpdate: (id: string, size: string, delta: number) => void;
  onRemove: (id: string, size: string) => void;
}

const Cart: React.FC<CartProps> = ({ cart, onUpdate, onRemove }) => {
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-8">
        <h2 className="text-6xl font-sporty uppercase opacity-20">Your bag is empty</h2>
        <p className="text-gray-500 max-w-md mx-auto">Looks like you haven't picked anything yet. Explore our latest drops and find your style.</p>
        <Link to="/shop" className="inline-block bg-black text-white px-12 py-4 font-bold uppercase tracking-widest hover:bg-yellow-500 hover:text-black transition-all">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <h1 className="text-5xl font-sporty uppercase mb-12 border-b-4 border-black inline-block">My Bag</h1>
      
      <div className="flex flex-col lg:flex-row gap-16">
        {/* List */}
        <div className="flex-grow space-y-8">
          {cart.map((item) => (
            <div key={`${item.id}-${item.selectedSize}`} className="flex gap-6 pb-8 border-b border-gray-100 group">
              <div className="w-24 sm:w-32 aspect-[3/4] bg-gray-100 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow flex flex-col justify-between py-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-sporty text-2xl uppercase">{item.name}</h3>
                    <p className="text-xs font-bold uppercase text-gray-400 mt-1">Size: {item.selectedSize}</p>
                  </div>
                  <button 
                    onClick={() => onRemove(item.id, item.selectedSize)}
                    className="text-gray-400 hover:text-red-600 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                  </button>
                </div>
                
                <div className="flex justify-between items-end mt-4">
                  <div className="flex items-center border border-gray-200">
                    <button 
                      onClick={() => onUpdate(item.id, item.selectedSize, -1)}
                      className="px-3 py-1 hover:bg-gray-100"
                    >-</button>
                    <span className="px-4 py-1 font-bold text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdate(item.id, item.selectedSize, 1)}
                      className="px-3 py-1 hover:bg-gray-100"
                    >+</button>
                  </div>
                  <p className="font-bold">₹{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="w-full lg:w-[400px]">
          <div className="bg-gray-50 p-8 space-y-6">
            <h3 className="text-2xl font-sporty uppercase border-b border-gray-200 pb-4">Order Summary</h3>
            
            <div className="space-y-4 text-sm font-semibold text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Shipping</span>
                <span className="text-green-600 uppercase text-xs">Calculated at Checkout</span>
              </div>
              <div className="pt-4 border-t border-gray-200 flex justify-between items-center text-xl text-black">
                <span className="font-sporty">Estimated Total</span>
                <span className="font-bold">₹{subtotal.toLocaleString()}</span>
              </div>
            </div>

            <Link to="/checkout" className="block w-full bg-black text-white py-5 text-center font-bold uppercase tracking-widest hover:bg-yellow-500 hover:text-black transition-all">
              Proceed to Checkout
            </Link>
            
            <div className="space-y-3 pt-4">
              <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest text-center">We Accept</p>
              <div className="flex justify-center gap-4 grayscale opacity-50">
                <img src="https://img.icons8.com/color/48/visa.png" className="h-6" alt="visa"/>
                <img src="https://img.icons8.com/color/48/mastercard.png" className="h-6" alt="mastercard"/>
                <img src="https://img.icons8.com/color/48/google-pay.png" className="h-6" alt="gpay"/>
                <img src="https://img.icons8.com/color/48/rupay.png" className="h-6" alt="rupay"/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
