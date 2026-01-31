
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';

interface HomeProps {
  products: Product[];
}

const Home: React.FC<HomeProps> = ({ products }) => {
  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-black text-white px-4">
        <img 
          src="https://picsum.photos/seed/hero/1920/1080" 
          alt="Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-1000"
        />
        <div className="relative z-10 text-center space-y-6 max-w-4xl">
          <h1 className="text-6xl md:text-9xl font-sporty leading-[0.8] tracking-tighter uppercase drop-shadow-2xl">
            Style <span className="gold-text">Matters</span><br/>
            Trending <span className="red-text">Fades</span>
          </h1>
          <p className="text-lg md:text-2xl uppercase font-bold tracking-[0.2em] max-w-2xl mx-auto">
            "Fashion is not about trending, it's about styling"
          </p>
          <div className="pt-8">
            <Link to="/shop" className="inline-block bg-white text-black px-10 py-4 font-bold uppercase tracking-widest hover:bg-yellow-500 transition-all transform hover:scale-105">
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div className="space-y-2">
            <h2 className="text-5xl font-sporty uppercase leading-none">New Drops</h2>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">Our latest performance & street gear</p>
          </div>
          <Link to="/shop" className="text-sm font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:text-yellow-600 hover:border-yellow-600 transition-all">View All Products</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Sporty Banner */}
      <section className="bg-red-600 py-12 overflow-hidden whitespace-nowrap">
        <div className="flex animate-marquee space-x-12 items-center">
          {[1,2,3,4,5,6].map(i => (
            <span key={i} className="text-white text-6xl md:text-8xl font-sporty uppercase tracking-tighter italic">
              YOSH.CO <span className="text-black">X</span> SPORTY <span className="text-black">X</span> BOLD <span className="text-black">X</span> GEN-Z
            </span>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 20s linear infinite;
            display: inline-flex;
            width: max-content;
          }
        `}</style>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px]">
        <Link to="/shop?category=Football Jerseys" className="md:col-span-2 relative group overflow-hidden bg-gray-900">
           <img src="https://picsum.photos/seed/fball/800/600" className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500" alt="Jerseys" />
           <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-5xl font-sporty uppercase group-hover:text-yellow-500 transition-colors">Football Jerseys</span>
           </div>
        </Link>
        <Link to="/shop?category=Watches" className="relative group overflow-hidden bg-gray-900">
           <img src="https://picsum.photos/seed/wat/400/600" className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500" alt="Watches" />
           <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-4xl font-sporty uppercase group-hover:text-yellow-500 transition-colors">Timepieces</span>
           </div>
        </Link>
      </section>
    </div>
  );
};

export default Home;
