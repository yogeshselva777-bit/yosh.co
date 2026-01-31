
import React, { useState } from 'react';
import { Product, Order, Category, Size } from '../types';
import { CATEGORIES } from '../constants';

interface AdminProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  orders: Order[];
}

const Admin: React.FC<AdminProps> = ({ products, setProducts, orders }) => {
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'add'>('products');
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    price: 0,
    category: 'T-Shirts',
    sizes: ['M', 'L'],
    description: '',
    image: 'https://picsum.photos/seed/new/600/800'
  });

  const handleDelete = (id: string) => {
    if (window.confirm("Delete this item?")) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const productToAdd = {
      ...newProduct,
      id: Date.now().toString(),
    } as Product;
    setProducts(prev => [productToAdd, ...prev]);
    setActiveTab('products');
    setNewProduct({
      name: '',
      price: 0,
      category: 'T-Shirts',
      sizes: ['M', 'L'],
      description: '',
      image: 'https://picsum.photos/seed/new/600/800'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h1 className="text-6xl font-sporty uppercase tracking-tighter">Command <span className="red-text">Center</span></h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Manage your fashion empire</p>
        </div>
        <div className="flex gap-4 border-b-2 border-black w-full md:w-auto">
          <button 
            onClick={() => setActiveTab('products')} 
            className={`px-6 py-2 uppercase font-bold text-xs tracking-widest ${activeTab === 'products' ? 'bg-black text-white' : ''}`}
          >Inventory</button>
          <button 
            onClick={() => setActiveTab('orders')} 
            className={`px-6 py-2 uppercase font-bold text-xs tracking-widest ${activeTab === 'orders' ? 'bg-black text-white' : ''}`}
          >Orders</button>
          <button 
            onClick={() => setActiveTab('add')} 
            className={`px-6 py-2 uppercase font-bold text-xs tracking-widest ${activeTab === 'add' ? 'bg-black text-white' : ''}`}
          >+ New Drop</button>
        </div>
      </div>

      {activeTab === 'products' && (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-4 border-black text-xs uppercase tracking-widest font-bold text-gray-500">
                <th className="py-4">Item</th>
                <th className="py-4">Category</th>
                <th className="py-4">Price</th>
                <th className="py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} className="border-b border-gray-100 group hover:bg-gray-50 transition-colors">
                  <td className="py-4 flex items-center space-x-4">
                    <img src={p.image} className="w-12 h-16 object-cover" alt="" />
                    <span className="font-bold uppercase tracking-tight">{p.name}</span>
                  </td>
                  <td className="py-4 text-sm font-semibold text-gray-500">{p.category}</td>
                  <td className="py-4 font-bold">₹{p.price.toLocaleString()}</td>
                  <td className="py-4 text-right space-x-4">
                    <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:underline uppercase text-[10px] font-bold tracking-widest">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="space-y-6">
          {orders.length === 0 ? (
            <p className="text-center py-20 text-gray-400 font-bold uppercase">No orders yet</p>
          ) : (
            orders.map(order => (
              <div key={order.id} className="border-2 border-black p-6 space-y-4">
                 <div className="flex justify-between items-start">
                   <div>
                     <h3 className="text-2xl font-sporty tracking-tight">Order #{order.id}</h3>
                     <p className="text-xs text-gray-400 font-bold uppercase">{order.date} • {order.status}</p>
                   </div>
                   <span className="text-2xl font-bold">₹{order.total.toLocaleString()}</span>
                 </div>
                 <div className="space-y-2">
                   <p className="text-xs font-bold uppercase text-yellow-500">Shipping To</p>
                   <p className="text-sm font-semibold">{order.customer.name} - {order.customer.address}</p>
                 </div>
                 <div className="pt-4 border-t border-gray-100 flex flex-wrap gap-4">
                    {order.items.map(item => (
                      <span key={item.id} className="text-[10px] bg-gray-100 px-2 py-1 rounded font-bold uppercase">
                        {item.quantity}x {item.name} ({item.selectedSize})
                      </span>
                    ))}
                 </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'add' && (
        <form onSubmit={handleAddProduct} className="max-w-2xl bg-gray-50 p-10 space-y-6">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
               <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Product Name</label>
               <input required className="w-full border-2 border-gray-200 p-4 focus:border-black outline-none" 
                 value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
             </div>
             <div className="space-y-2">
               <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Price (INR)</label>
               <input required type="number" className="w-full border-2 border-gray-200 p-4 focus:border-black outline-none" 
                 value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})} />
             </div>
           </div>

           <div className="space-y-2">
             <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Category</label>
             <select className="w-full border-2 border-gray-200 p-4 focus:border-black outline-none" 
               value={newProduct.category} onChange={e => setNewProduct({...newProduct, category: e.target.value as Category})}>
               {CATEGORIES.map(c => <option key={c}>{c}</option>)}
             </select>
           </div>

           <div className="space-y-2">
             <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Description</label>
             <textarea required rows={4} className="w-full border-2 border-gray-200 p-4 focus:border-black outline-none resize-none" 
               value={newProduct.description} onChange={e => setNewProduct({...newProduct, description: e.target.value})} />
           </div>

           <button className="w-full bg-black text-white py-5 font-bold uppercase tracking-widest hover:bg-yellow-500 hover:text-black transition-all">
             Launch Product
           </button>
        </form>
      )}
    </div>
  );
};

export default Admin;
