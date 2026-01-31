
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Product, Size } from '../types';

interface ProductDetailsProps {
  products: Product[];
  onAddToCart: (product: Product, size: Size) => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ products, onAddToCart }) => {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (product && product.sizes.length > 0) {
      if (product.sizes.length === 1) setSelectedSize(product.sizes[0]);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl font-sporty mb-6">Product Not Found</h2>
        <Link to="/shop" className="bg-black text-white px-8 py-3 font-bold uppercase tracking-widest">Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      setMessage("Please select a size first!");
      return;
    }
    onAddToCart(product, selectedSize);
    setMessage("Item added to cart successfully!");
    setTimeout(() => setMessage(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Gallery */}
        <div className="lg:w-1/2">
          <div className="aspect-[3/4] overflow-hidden bg-gray-100">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Info */}
        <div className="lg:w-1/2 space-y-8">
          <div>
            <p className="text-sm font-bold uppercase text-red-600 tracking-widest mb-2">{product.category}</p>
            <h1 className="text-5xl md:text-6xl font-sporty uppercase tracking-tighter leading-none">{product.name}</h1>
            <p className="text-3xl font-bold mt-4">₹{product.price.toLocaleString()}</p>
          </div>

          <p className="text-gray-600 leading-relaxed text-lg italic">
            {product.description}
          </p>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest flex justify-between items-center">
              Select Size
              <span className="text-xs text-gray-400 font-normal normal-case">Size Chart</span>
            </h3>
            <div className="flex flex-wrap gap-4">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-14 h-14 flex items-center justify-center border-2 font-bold transition-all ${
                    selectedSize === size ? 'border-black bg-black text-white' : 'border-gray-200 text-gray-500 hover:border-black'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 space-y-4">
            <button 
              onClick={handleAddToCart}
              className="w-full bg-black text-white py-5 font-bold uppercase tracking-widest hover:bg-yellow-500 hover:text-black transition-all transform active:scale-95"
            >
              Add to Cart
            </button>
            {message && (
              <p className={`text-center font-bold text-sm ${message.includes('success') ? 'text-green-600' : 'text-red-600'}`}>
                {message}
              </p>
            )}
            <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest font-bold">
              Free Shipping on orders above ₹1,999 • Easy Returns
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-10">
             <div className="text-center p-4 border border-gray-100">
               <svg className="w-6 h-6 mx-auto mb-2 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.040L3 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622l-.382-3.016z"></path></svg>
               <span className="text-[10px] uppercase font-bold text-gray-600">Original Gear</span>
             </div>
             <div className="text-center p-4 border border-gray-100">
               <svg className="w-6 h-6 mx-auto mb-2 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
               <span className="text-[10px] uppercase font-bold text-gray-600">Quick Delivery</span>
             </div>
             <div className="text-center p-4 border border-gray-100">
               <svg className="w-6 h-6 mx-auto mb-2 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
               <span className="text-[10px] uppercase font-bold text-gray-600">Safe Payments</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
