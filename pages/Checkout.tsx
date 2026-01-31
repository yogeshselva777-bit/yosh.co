
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CartItem, Order } from '../types';

interface CheckoutProps {
  cart: CartItem[];
  onOrderSuccess: (order: Order) => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, onOrderSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Dummy payment delay
    setTimeout(() => {
      const order: Order = {
        id: `ORD-${Date.now()}`,
        items: [...cart],
        total: subtotal,
        status: 'Paid',
        date: new Date().toLocaleDateString(),
        customer: {
          name: formData.name,
          email: formData.email,
          address: `${formData.address}, ${formData.city} - ${formData.pincode}`
        }
      };
      onOrderSuccess(order);
      setIsProcessing(false);
      alert(`Payment Successful via Razorpay Demo! Order ID: ${order.id}`);
      navigate('/');
    }, 2000);
  };

  if (cart.length === 0) {
    return <div className="max-w-7xl mx-auto px-4 py-20 text-center">Empty Cart</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Form */}
        <div className="flex-grow">
          <h2 className="text-4xl font-sporty uppercase mb-8">Delivery Details</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Full Name</label>
                <input 
                  required
                  className="w-full border-2 border-gray-100 p-4 focus:border-black outline-none transition-colors"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email</label>
                <input 
                  required
                  type="email"
                  className="w-full border-2 border-gray-100 p-4 focus:border-black outline-none transition-colors"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Shipping Address</label>
              <textarea 
                required
                className="w-full border-2 border-gray-100 p-4 focus:border-black outline-none transition-colors"
                rows={3}
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
              ></textarea>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
               <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">City</label>
                <input required className="w-full border-2 border-gray-100 p-4 focus:border-black outline-none" 
                  value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Pincode</label>
                <input required className="w-full border-2 border-gray-100 p-4 focus:border-black outline-none" 
                  value={formData.pincode} onChange={(e) => setFormData({...formData, pincode: e.target.value})} />
              </div>
              <div className="col-span-2 md:col-span-1 space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Phone</label>
                <input required className="w-full border-2 border-gray-100 p-4 focus:border-black outline-none" 
                  value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
              </div>
            </div>

            <div className="pt-8 border-t border-gray-100">
               <button 
                disabled={isProcessing}
                className={`w-full bg-black text-white py-5 font-bold uppercase tracking-widest flex items-center justify-center space-x-3 hover:bg-yellow-500 hover:text-black transition-all ${isProcessing ? 'opacity-50' : ''}`}
               >
                 {isProcessing ? (
                   <>
                    <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Securing Payment...</span>
                   </>
                 ) : (
                   <>
                    <img src="https://img.icons8.com/external-tal-revivo-bold-tal-revivo/24/000000/external-razorpay-the-easiest-way-to-accept-payments-online-with-the-widest-set-of-payment-modes-logo-bold-tal-revivo.png" className="h-5" alt="razorpay"/>
                    <span>Pay ₹{subtotal.toLocaleString()}</span>
                   </>
                 )}
               </button>
               <p className="text-[10px] text-center text-gray-400 mt-4 font-bold uppercase">This is a demo mode - No real money will be deducted</p>
            </div>
          </form>
        </div>

        {/* Sidebar Order Summary */}
        <div className="w-full lg:w-[400px]">
          <div className="bg-white border-4 border-black p-8">
            <h3 className="text-2xl font-sporty uppercase mb-6">Review Items</h3>
            <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2">
              {cart.map(item => (
                <div key={`${item.id}-${item.selectedSize}`} className="flex justify-between text-sm">
                  <span className="font-semibold text-gray-500">{item.quantity}x {item.name} ({item.selectedSize})</span>
                  <span className="font-bold">₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            <div className="border-t-2 border-dashed border-gray-200 pt-4 space-y-2">
               <div className="flex justify-between text-sm font-bold">
                 <span>Subtotal</span>
                 <span>₹{subtotal.toLocaleString()}</span>
               </div>
               <div className="flex justify-between text-sm font-bold">
                 <span>Shipping</span>
                 <span className="text-green-600">FREE</span>
               </div>
               <div className="flex justify-between text-xl font-bold pt-4 text-red-600">
                 <span className="font-sporty">Total</span>
                 <span>₹{subtotal.toLocaleString()}</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
