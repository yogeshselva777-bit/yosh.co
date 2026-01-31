
import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Product, Category } from '../types';
import { CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';

interface ShopProps {
  products: Product[];
}

const Shop: React.FC<ShopProps> = ({ products }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const searchTerm = searchParams.get('search') || '';

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [sortOrder, setSortOrder] = useState('newest');

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchCategory = activeCategory === 'All' || p.category === activeCategory;
      const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.category.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCategory && matchSearch;
    }).sort((a, b) => {
      if (sortOrder === 'price-low') return a.price - b.price;
      if (sortOrder === 'price-high') return b.price - a.price;
      return 0;
    });
  }, [products, activeCategory, searchTerm, sortOrder]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-64 space-y-10">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-black pb-2">Filter By Category</h3>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => setActiveCategory('All')}
                  className={`text-sm uppercase font-semibold hover:text-red-600 transition-colors ${activeCategory === 'All' ? 'text-red-600' : 'text-gray-500'}`}
                >
                  All Items
                </button>
              </li>
              {CATEGORIES.map(cat => (
                <li key={cat}>
                  <button 
                    onClick={() => setActiveCategory(cat)}
                    className={`text-sm uppercase font-semibold hover:text-red-600 transition-colors ${activeCategory === cat ? 'text-red-600' : 'text-gray-500'}`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-black pb-2">Sort By</h3>
            <select 
              className="w-full bg-white border border-gray-200 p-2 text-sm focus:outline-none"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="newest">Latest Arrivals</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-grow">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-4xl font-sporty uppercase">
              {activeCategory === 'All' ? 'Collection' : activeCategory}
              <span className="text-gray-400 text-lg ml-3">({filteredProducts.length})</span>
            </h2>
            {searchTerm && (
              <button onClick={() => setSearchParams({})} className="text-xs font-bold uppercase underline">Clear Search</button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-2xl font-sporty text-gray-400 mb-6">No products found</p>
              <button 
                onClick={() => {setActiveCategory('All'); setSearchParams({});}}
                className="bg-black text-white px-8 py-3 font-bold uppercase text-sm tracking-widest"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Shop;
