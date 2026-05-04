import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../CartContext';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Our Story', path: '/about' },
  { name: 'Collections', path: '/collections' },
  { name: 'Botanicals', path: '/botanicals' },
];

export function Header() {
  const location = useLocation();
  const { cartCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav">
      <div className="flex justify-between items-center w-full px-8 py-4 max-w-screen-2xl mx-auto h-20">
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-serif tracking-wide transition-colors duration-300 ${
                  isActive 
                    ? 'text-brand-primary border-b border-brand-primary pb-1' 
                    : 'text-brand-primary/50 hover:text-brand-primary'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        <Link to="/" className="absolute left-1/2 -translate-x-1/2">
          <img 
            src="https://i.postimg.cc/vBkMdmHW/Aranyalogo.avif" 
            alt="Aaranya" 
            className="h-12 w-auto object-contain"
          />
        </Link>

        <div className="flex gap-6 items-center">
          <button className="text-brand-primary/80 hover:text-brand-primary transition-colors cursor-pointer">
            <Search size={22} strokeWidth={1.5} />
          </button>
          <button className="text-brand-primary/80 hidden md:block hover:text-brand-primary transition-colors cursor-pointer">
            <User size={22} strokeWidth={1.5} />
          </button>
          <Link to="/checkout" className="text-brand-primary/80 hover:text-brand-primary transition-colors relative">
            <ShoppingBag size={22} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-secondary text-white text-[8px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
          <button 
            className="md:hidden text-brand-primary cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 w-full bg-brand-background/95 backdrop-blur-2xl border-b border-brand-primary/5 p-8 flex flex-col gap-6 items-center shadow-xl"
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-xl font-serif tracking-wide transition-colors duration-300 ${
                    isActive ? 'text-brand-secondary underline underline-offset-8' : 'text-brand-primary'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="bg-brand-ivory border-t border-brand-primary/5 mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center px-12 py-16 w-full gap-8 max-w-screen-2xl mx-auto">
        <Link to="/">
          <img 
            src="https://i.postimg.cc/vBkMdmHW/Aranyalogo.avif" 
            alt="Aaranya" 
            className="h-10 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
          />
        </Link>
        <div className="flex flex-wrap justify-center gap-8">
          {['Our Story', 'Sustainability', 'Shipping & Returns', 'Privacy Policy', 'Contact Us'].map((link) => (
            <a key={link} href="#" className="font-serif text-sm text-brand-primary/60 hover:text-brand-primary transition-colors">
              {link}
            </a>
          ))}
        </div>
        <div className="text-brand-primary/30 text-[10px] font-sans font-bold uppercase tracking-widest text-center md:text-right">
          © 2024 Aaranya Botanical Wisdom. <br className="md:hidden" /> All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <motion.main 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-grow pt-24"
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
}
