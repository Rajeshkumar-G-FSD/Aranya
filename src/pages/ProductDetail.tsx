import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { RADIANCE_ELIXIR } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext';

export function ProductDetailPage() {
  const [activeTab, setActiveTab] = useState<string | null>('Key Ingredients');
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const toggleTab = (tab: string) => {
    setActiveTab(activeTab === tab ? null : tab);
  };

  const handleAddToCart = () => {
    addToCart(RADIANCE_ELIXIR);
  };

  const handleBuyNow = () => {
    addToCart(RADIANCE_ELIXIR);
    navigate('/checkout');
  };

  const tabs = [
    { title: 'Key Ingredients', content: 'Each drop is a concentrated blend of cold-pressed botanicals selected for their restorative properties.' },
    { title: 'The Ritual', content: 'Apply 3-4 drops onto clean, damp skin. Gently massage in upward circular motions until fully absorbed.' },
    { title: 'Shipping & Returns', content: 'Complimentary shipping on all orders. Returns accepted within 14 days of delivery.' },
  ];

  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-16 pt-12 pb-24">
      {/* Breadcrumbs */}
      <nav className="mb-12">
        <div className="flex items-center gap-2 text-sm font-sans text-brand-primary/40">
          <Link to="/" className="hover:text-brand-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/collections" className="hover:text-brand-primary transition-colors">Botanicals</Link>
          <span>/</span>
          <span className="text-brand-primary font-medium">{RADIANCE_ELIXIR.name}</span>
        </div>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
        {/* Gallery */}
        <div className="md:col-span-7 flex flex-col gap-6">
          <div className="w-full aspect-[4/5] bg-brand-ivory overflow-hidden shadow-ambient rounded-lg">
            <img 
              src={RADIANCE_ELIXIR.image} 
              alt={RADIANCE_ELIXIR.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-square bg-brand-ivory rounded overflow-hidden shadow-sm hover:ring-1 hover:ring-brand-gold/30 transition-all cursor-pointer">
                <img src={RADIANCE_ELIXIR.image} alt="Thumbnail" className="w-full h-full object-cover opacity-80" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="md:col-span-5 flex flex-col pt-8">
          <header className="mb-10">
            <h1 className="font-serif text-4xl md:text-5xl text-brand-primary mb-4 leading-tight">{RADIANCE_ELIXIR.name}</h1>
            <p className="font-serif text-3xl text-brand-primary/60">${RADIANCE_ELIXIR.price.toFixed(2)}</p>
          </header>

          <div className="flex flex-wrap gap-3 mb-10">
            {RADIANCE_ELIXIR.ingredients?.map((tag) => (
              <span key={tag} className="px-4 py-2 rounded-full border border-brand-primary/10 font-serif italic text-sm text-brand-primary/80 bg-white/50">
                {tag}
              </span>
            ))}
          </div>

          <div className="mb-12 space-y-6">
            <p className="font-sans text-lg text-brand-primary/70 leading-relaxed">
              {RADIANCE_ELIXIR.description}
            </p>
            <p className="font-sans text-brand-primary/50 text-sm leading-relaxed">
              Sourced sustainably from the foothills of the Himalayas, each drop carries the life force of raw, unrefined nature.
            </p>
          </div>

          <div className="flex flex-col gap-4 mb-20">
            <button 
              onClick={handleAddToCart}
              className="bg-brand-primary text-white py-5 px-8 hover:bg-brand-secondary transition-colors duration-300 font-sans text-xs font-bold uppercase tracking-[0.2em] shadow-lg cursor-pointer"
            >
              Add to Cart
            </button>
            <button 
              onClick={handleBuyNow}
              className="border border-brand-primary/10 text-brand-primary py-5 px-8 hover:bg-brand-primary/5 transition-colors duration-300 font-sans text-xs font-bold uppercase tracking-[0.2em] cursor-pointer"
            >
              Buy Now
            </button>
          </div>

          {/* Accordions */}
          <div className="border-t border-brand-primary/10">
            {tabs.map((tab) => (
              <div key={tab.title} className="border-b border-brand-primary/5">
                <button 
                  onClick={() => toggleTab(tab.title)}
                  className="w-full py-6 flex justify-between items-center text-left group"
                >
                  <h3 className="font-serif text-xl text-brand-primary transition-colors group-hover:text-brand-secondary">
                    {tab.title}
                  </h3>
                  {activeTab === tab.title ? <Minus size={20} /> : <Plus size={20} className="text-brand-primary/20" />}
                </button>
                <AnimatePresence>
                  {activeTab === tab.title && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-8 font-sans text-brand-primary/60 leading-relaxed italic">
                        {tab.content}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
