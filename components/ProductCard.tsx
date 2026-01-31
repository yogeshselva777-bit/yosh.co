
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group relative bg-white border border-gray-100 overflow-hidden transition-all hover:shadow-2xl">
      <Link to={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
        <div className="absolute bottom-4 left-4 right-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button className="w-full bg-black text-white font-bold py-3 text-sm uppercase tracking-widest hover:bg-yellow-500 hover:text-black transition-colors">
            View Details
          </button>
        </div>
      </Link>
      
      <div className="p-4 space-y-1">
        <div className="flex justify-between items-start">
          <p className="text-[10px] font-bold uppercase tracking-tighter text-gray-400">{product.category}</p>
          <p className="text-sm font-bold">₹{product.price.toLocaleString()}</p>
        </div>
        <h3 className="font-sporty text-xl truncate tracking-tight">{product.name}</h3>
        <div className="flex gap-1 pt-1">
          {product.sizes.map(size => (
            <span key={size} className="text-[9px] border border-gray-200 px-1.5 py-0.5 rounded uppercase font-bold text-gray-500">{size}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
