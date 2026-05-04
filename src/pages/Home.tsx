import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { COLLECTIONS } from '../constants';
import { Link } from 'react-router-dom';

const HERO_IMAGES = [
  'https://i.postimg.cc/MTNx8GKM/Aranyahero1.avif',
  'https://i.postimg.cc/ZR2ZhqK3/Aranyahero2.avif',
  'https://i.postimg.cc/brnPYjs1/Aranyahero3.avif',
  'https://i.postimg.cc/RhtmCzNn/Aranyahero4.avif',
  'https://i.postimg.cc/NM5YVXYF/Aranya-Bodycare.avif',
  'https://i.postimg.cc/V6p1cNLg/Aranyaproducts.avif',
];

export function HomePage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
        {/* Background Slider */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img 
              src={HERO_IMAGES[currentImageIndex]} 
              alt="Hero Background"
              className="w-full h-full object-cover"
            />
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-brand-primary/20 backdrop-blur-[1px]" />
          </motion.div>
        </AnimatePresence>

        {/* Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative z-10 flex flex-col items-center text-center max-w-2xl px-6 py-12 mx-4 bg-white/60 backdrop-blur-2xl rounded-xl border border-white/30 shadow-ambient"
        >
          <h1 className="font-serif text-5xl md:text-6xl text-brand-primary mb-4 leading-tight">Return to Nature</h1>
          <p className="font-sans text-lg text-brand-primary/70 mb-8 px-4">
            Discover our curated selection of ancient botanical remedies and heritage textiles, designed for the modern sanctuary.
          </p>
          <Link 
            to="/collections"
            className="bg-brand-primary text-white px-10 py-4 rounded-sm hover:bg-brand-secondary transition-colors duration-300 font-sans text-xs font-semibold uppercase tracking-[0.2em]"
          >
            Shop Now
          </Link>

          {/* Slider Indicators */}
          <div className="flex gap-2 mt-12">
            {HERO_IMAGES.map((_, index) => (
              <div 
                key={index}
                className={`h-1 rounded-full transition-all duration-500 ${
                  index === currentImageIndex ? 'w-8 bg-brand-primary' : 'w-2 bg-brand-primary/20'
                }`}
              />
            ))}
          </div>
        </motion.div>
      </section>

      {/* Curated Collections Section */}
      <section className="py-24 px-6 md:px-16 max-w-screen-2xl mx-auto overflow-hidden w-full">
        <div className="flex justify-between items-end mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-brand-primary">Curated Collections</h2>
          <div className="hidden md:flex gap-4">
            <button className="w-12 h-12 rounded-full border border-brand-primary/10 flex items-center justify-center text-brand-primary hover:bg-brand-primary/5 transition-colors">
              <ArrowLeft size={20} />
            </button>
            <button className="w-12 h-12 rounded-full border border-brand-primary/10 flex items-center justify-center text-brand-primary hover:bg-brand-primary/5 transition-colors">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div className="flex overflow-x-auto gap-8 pb-12 pt-4 hide-scrollbar snap-x snap-mandatory">
          {COLLECTIONS.map((collection, index) => (
            <motion.div 
              key={collection.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex-none w-[85vw] md:w-[450px] snap-center group cursor-pointer"
            >
              <div className="relative h-[600px] w-full rounded-xl overflow-hidden shadow-ambient transition-all duration-700 ease-out group-hover:-translate-y-2 group-hover:shadow-xl bg-brand-ivory">
                <img 
                  src={collection.image} 
                  alt={collection.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 p-8 w-full transform transition-transform duration-500 translate-y-4 group-hover:translate-y-0 text-white">
                  <span className="inline-block px-3 py-1 mb-4 rounded-full bg-white/20 backdrop-blur-md border border-white/20 font-sans text-[10px] font-bold uppercase tracking-widest text-white">
                    {collection.tag}
                  </span>
                  <h3 className="font-serif text-2xl mb-2">{collection.title}</h3>
                  <p className="font-sans text-sm text-white/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {collection.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
