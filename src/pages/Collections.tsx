import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, X, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { Link } from 'react-router-dom';

const categories = [
  { name: 'Masalas', sub: ['Everyday Blends', 'Premium Spices'] },
  { name: 'Soup Powders', sub: [] },
  { name: 'Herbal Teas', sub: [] },
  { name: 'Wellness Elixirs', sub: [] },
];

export function CollectionsPage() {
  const [selectedSub, setSelectedSub] = useState('Premium Spices');

  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-16 pt-12 pb-24">
      {/* Header */}
      <header className="mb-20 text-center max-w-2xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl text-brand-primary mb-4">Botanical Collections</h1>
        <p className="font-sans text-lg text-brand-primary/60">
          Discover our curated selection of ancient Indian formulations, ethically sourced and mindfully blended for modern rituals.
        </p>
      </header>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="sticky top-32">
            <h2 className="font-sans text-[10px] font-bold text-brand-primary/40 uppercase tracking-[0.2em] mb-6 border-b border-brand-primary/5 pb-2">
              Filter by Category
            </h2>
            <ul className="space-y-4">
              {categories.map((cat) => (
                <li key={cat.name} className="group">
                  <div className="flex justify-between items-center cursor-pointer mb-2">
                    <span className="font-sans text-brand-primary group-hover:text-brand-secondary transition-colors">{cat.name}</span>
                    <ChevronDown size={14} className="text-brand-primary/20 group-hover:text-brand-secondary transition-colors" />
                  </div>
                  {cat.sub.length > 0 && (
                    <ul className="pl-4 space-y-3 pt-2 mb-4">
                      {cat.sub.map((sub) => (
                        <li key={sub} className="flex items-center gap-3 cursor-pointer group/item" onClick={() => setSelectedSub(sub)}>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${sub === selectedSub ? 'border-brand-secondary' : 'border-brand-primary/10 group-hover/item:border-brand-secondary'}`}>
                            {sub === selectedSub && <div className="w-2 h-2 rounded-full bg-brand-secondary" />}
                          </div>
                          <span className={`font-sans text-sm ${sub === selectedSub ? 'text-brand-primary font-medium' : 'text-brand-primary/50 group-hover/item:text-brand-primary'}`}>
                            {sub}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            <h2 className="font-sans text-[10px] font-bold text-brand-primary/40 uppercase tracking-[0.2em] mt-12 mb-6 border-b border-brand-primary/5 pb-2">
              Price Range
            </h2>
            <div className="px-2">
              <div className="h-0.5 bg-brand-primary/5 rounded-full relative mb-4">
                <div className="absolute left-0 w-1/2 h-full bg-brand-secondary rounded-full" />
                <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -track-x-1/2 translate-x-[-50%] w-4 h-4 bg-brand-primary rounded-full shadow-md cursor-pointer" />
              </div>
              <div className="flex justify-between font-sans text-[10px] text-brand-primary/40 uppercase font-semibold">
                <span>$10</span>
                <span>$150+</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid Container */}
        <div className="flex-1">
          {/* Active Filters & Sort */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4">
            <div className="flex gap-2 flex-wrap items-center">
              <span className="px-3 py-1 bg-brand-ivory border border-brand-primary/5 rounded-full font-sans text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                {selectedSub}
                <button className="hover:text-brand-secondary transition-colors"><X size={12} /></button>
              </span>
              <button className="text-xs text-brand-secondary hover:text-brand-primary transition-colors underline underline-offset-4 ml-2">
                Clear all
              </button>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="font-sans text-[10px] font-bold text-brand-primary/30 uppercase tracking-widest">Sort by:</span>
              <button className="flex items-center gap-1 font-sans text-sm text-brand-primary hover:text-brand-secondary transition-colors">
                Featured
                <ChevronDown size={14} />
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {PRODUCTS.map((product) => (
              <motion.div 
                key={product.id}
                whileHover={{ y: -8 }}
                className="group cursor-pointer flex flex-col items-center"
              >
                <Link to="/product/radiance-elixir" className="w-full">
                  <div className="w-full aspect-[3/4] bg-brand-ivory rounded-lg overflow-hidden relative mb-6 shadow-ambient border border-transparent hover:border-brand-gold/20 transition-all duration-500">
                    {product.badge && (
                      <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-white/80 backdrop-blur-md rounded-full font-sans text-[10px] font-bold uppercase tracking-widest text-brand-primary border border-brand-primary/5">
                        {product.badge}
                      </div>
                    )}
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="font-serif text-2xl text-brand-primary mb-1 group-hover:text-brand-secondary transition-colors">{product.name}</h3>
                    <p className="font-sans text-sm text-brand-primary/40 mb-3">{product.category}</p>
                    <p className="font-sans text-brand-primary font-medium opacity-80">${product.price.toFixed(2)}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-20 flex justify-center items-center gap-4">
            <button className="w-10 h-10 rounded-full border border-brand-primary/10 flex items-center justify-center text-brand-primary/40 hover:border-brand-secondary hover:text-brand-secondary transition-colors disabled:opacity-30">
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center text-sm font-medium">1</button>
              <button className="w-10 h-10 rounded-full text-brand-primary/40 hover:bg-brand-primary/5 transition-colors flex items-center justify-center text-sm font-medium">2</button>
              <button className="w-10 h-10 rounded-full text-brand-primary/40 hover:bg-brand-primary/5 transition-colors flex items-center justify-center text-sm font-medium">3</button>
            </div>
            <button className="w-10 h-10 rounded-full border border-brand-primary/10 flex items-center justify-center text-brand-primary/40 hover:border-brand-secondary hover:text-brand-secondary transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
