import React, { useState } from 'react';
import { ArrowLeft, Lock, CreditCard, QrCode, Truck, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';

export function CheckoutPage() {
  const { items } = useCart();
  const [step, setStep] = useState<'shipping' | 'payment'>('shipping');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cod'>('card');

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="bg-brand-background min-h-screen">
      <header className="w-full py-8 px-6 md:px-16 border-b border-brand-primary/5 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
          <Link to="/product/radiance-elixir" className="text-brand-primary/40 hover:text-brand-primary transition-colors flex items-center gap-2">
            <ArrowLeft size={18} />
            <span className="font-sans text-sm font-medium">Return to Product</span>
          </Link>
          <Link to="/">
            <img 
              src="https://i.postimg.cc/vBkMdmHW/Aranyalogo.avif" 
              alt="Aaranya" 
              className="h-10 w-auto object-contain"
            />
          </Link>
          <div className="w-[100px]" /> 
        </div>
      </header>

      <main className="max-w-screen-2xl mx-auto px-6 md:px-16 py-12 lg:py-24">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="font-serif text-3xl text-brand-primary mb-4">Your cart is empty</h2>
            <Link to="/collections" className="text-brand-secondary underline underline-offset-4">Browse our collections</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Left Column: Shipping & Payment */}
            <div className="lg:col-span-7 flex flex-col gap-12">
              {/* Stepper */}
              <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary/40 mb-4">
                <span className={step === 'shipping' ? 'text-brand-secondary' : 'text-brand-primary/20'}>Shipping</span>
                <span className="w-8 h-[1px] bg-brand-primary/10" />
                <span className={step === 'payment' ? 'text-brand-secondary' : 'text-brand-primary/20'}>Payment</span>
                <span className="w-8 h-[1px] bg-brand-primary/10" />
                <span className="text-brand-primary/20">Review</span>
              </div>

              {step === 'shipping' ? (
                <section className="bg-white rounded-xl shadow-ambient p-8 md:p-12 border border-brand-primary/5">
                  <div className="mb-10">
                    <h2 className="font-serif text-3xl text-brand-primary mb-2">Shipping Information</h2>
                    <p className="font-sans text-sm text-brand-primary/40">Please enter your details exactly as they should appear on your package.</p>
                  </div>

                  <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={(e) => { e.preventDefault(); setStep('payment'); }}>
                    <div className="space-y-2">
                      <label className="font-sans text-[10px] font-bold text-brand-primary/40 uppercase tracking-widest ml-1">First Name</label>
                      <input required type="text" placeholder="Jane" className="w-full bg-brand-ivory border-none rounded-lg px-5 py-4 font-sans text-brand-primary focus:ring-1 focus:ring-brand-gold/30 transition-shadow" />
                    </div>
                    <div className="space-y-2">
                      <label className="font-sans text-[10px] font-bold text-brand-primary/40 uppercase tracking-widest ml-1">Last Name</label>
                      <input required type="text" placeholder="Doe" className="w-full bg-brand-ivory border-none rounded-lg px-5 py-4 font-sans text-brand-primary focus:ring-1 focus:ring-brand-gold/30 transition-shadow" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="font-sans text-[10px] font-bold text-brand-primary/40 uppercase tracking-widest ml-1">Email Address</label>
                      <input required type="email" placeholder="jane.doe@example.com" className="w-full bg-brand-ivory border-none rounded-lg px-5 py-4 font-sans text-brand-primary focus:ring-1 focus:ring-brand-gold/30 transition-shadow" />
                    </div>
                    
                    <div className="md:col-span-2 my-4 h-[1px] bg-brand-primary/5" />

                    <div className="space-y-4 md:col-span-2">
                      <label className="font-sans text-[10px] font-bold text-brand-primary/40 uppercase tracking-widest ml-1">Street Address</label>
                      <input required type="text" placeholder="Apartment, suite, etc." className="w-full bg-brand-ivory border-none rounded-lg px-5 py-4 font-sans text-brand-primary focus:ring-1 focus:ring-brand-gold/30 transition-shadow" />
                      <input required type="text" placeholder="Street Name" className="w-full bg-brand-ivory border-none rounded-lg px-5 py-4 font-sans text-brand-primary focus:ring-1 focus:ring-brand-gold/30 transition-shadow" />
                    </div>

                    <div className="space-y-2">
                      <label className="font-sans text-[10px] font-bold text-brand-primary/40 uppercase tracking-widest ml-1">City</label>
                      <input required type="text" placeholder="Mumbai" className="w-full bg-brand-ivory border-none rounded-lg px-5 py-4 font-sans text-brand-primary focus:ring-1 focus:ring-brand-gold/30 transition-shadow" />
                    </div>
                    <div className="space-y-2">
                      <label className="font-sans text-[10px] font-bold text-brand-primary/40 uppercase tracking-widest ml-1">State / Province</label>
                      <select className="w-full bg-brand-ivory border-none rounded-lg px-5 py-4 font-sans text-brand-primary focus:ring-1 focus:ring-brand-gold/30 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22currentColor%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:16px_16px] bg-no-repeat bg-[right_1.25rem_center]">
                        <option>Maharashtra</option>
                        <option>Karnataka</option>
                        <option>Delhi</option>
                      </select>
                    </div>

                    <button type="submit" className="md:col-span-2 bg-brand-primary text-white py-6 px-12 rounded-lg hover:bg-brand-secondary transition-colors duration-300 font-sans text-sm font-bold uppercase tracking-[0.2em] shadow-xl mt-4">
                      Continue to Payment
                    </button>
                  </form>
                </section>
              ) : (
                <section className="bg-white rounded-xl shadow-ambient p-8 md:p-12 border border-brand-primary/5">
                  <div className="flex justify-between items-center mb-10">
                    <h2 className="font-serif text-3xl text-brand-primary">Payment Method</h2>
                    <Lock size={20} className="text-brand-primary/20" />
                  </div>
                  
                  <div className="space-y-4">
                    <div 
                      onClick={() => setPaymentMethod('card')}
                      className={`border rounded-lg p-6 flex items-center justify-between cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-brand-secondary ring-1 ring-brand-secondary' : 'border-brand-primary/10 hover:border-brand-primary/30'}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${paymentMethod === 'card' ? 'border-brand-secondary' : 'border-brand-primary/20'}`}>
                          {paymentMethod === 'card' && <div className="w-3 h-3 rounded-full bg-brand-secondary" />}
                        </div>
                        <div>
                          <span className="font-sans font-medium text-brand-primary block">Credit / Debit Card</span>
                          <span className="text-[10px] text-brand-primary/40 uppercase tracking-widest">Visa, Mastercard, RuPay</span>
                        </div>
                      </div>
                      <CreditCard size={24} className="text-brand-primary/20" />
                    </div>

                    <div 
                      onClick={() => setPaymentMethod('upi')}
                      className={`border rounded-lg p-6 flex items-center justify-between cursor-pointer transition-all ${paymentMethod === 'upi' ? 'border-brand-secondary ring-1 ring-brand-secondary' : 'border-brand-primary/10 hover:border-brand-primary/30'}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${paymentMethod === 'upi' ? 'border-brand-secondary' : 'border-brand-primary/20'}`}>
                          {paymentMethod === 'upi' && <div className="w-3 h-3 rounded-full bg-brand-secondary" />}
                        </div>
                        <div>
                          <span className="font-sans font-medium text-brand-primary block">UPI Transfer</span>
                          <span className="text-[10px] text-brand-primary/40 uppercase tracking-widest">GPay, PhonePe, Paytm</span>
                        </div>
                      </div>
                      <QrCode size={24} className="text-brand-primary/20" />
                    </div>

                    <div 
                      onClick={() => setPaymentMethod('cod')}
                      className={`border rounded-lg p-6 flex items-center justify-between cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-brand-secondary ring-1 ring-brand-secondary' : 'border-brand-primary/10 hover:border-brand-primary/30'}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${paymentMethod === 'cod' ? 'border-brand-secondary' : 'border-brand-primary/20'}`}>
                          {paymentMethod === 'cod' && <div className="w-3 h-3 rounded-full bg-brand-secondary" />}
                        </div>
                        <div>
                          <span className="font-sans font-medium text-brand-primary block">Cash on Delivery</span>
                          <span className="text-[10px] text-brand-primary/40 uppercase tracking-widest">Pay at your doorstep</span>
                        </div>
                      </div>
                      <Truck size={24} className="text-brand-primary/20" />
                    </div>
                  </div>

                  <div className="mt-12 flex flex-col gap-4">
                    <button className="bg-brand-primary text-white py-6 px-12 rounded-lg hover:bg-brand-secondary transition-colors duration-300 font-sans text-sm font-bold uppercase tracking-[0.2em] shadow-xl">
                      Complete Secure Purchase
                    </button>
                    <button 
                      onClick={() => setStep('shipping')}
                      className="text-brand-primary/40 hover:text-brand-primary transition-colors font-sans text-[10px] font-bold uppercase tracking-widest text-center"
                    >
                      Back to Shipping
                    </button>
                  </div>
                </section>
              )}
            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-5 sticky top-32">
              <div className="bg-white rounded-xl shadow-ambient p-10 border border-brand-primary/5 flex flex-col gap-8">
                <h3 className="font-serif text-2xl text-brand-primary border-b border-brand-primary/5 pb-6">Order Summary</h3>
                
                <div className="flex flex-col gap-6 max-h-[400px] overflow-y-auto px-1 hide-scrollbar">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-20 h-28 bg-brand-ivory rounded overflow-hidden relative flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        <div className="absolute top-0 right-0 bg-brand-gold text-white text-[10px] font-bold w-6 h-6 flex items-center justify-center rounded-bl">
                          {item.quantity}
                        </div>
                      </div>
                      <div className="flex flex-col flex-grow py-1">
                        <h4 className="font-serif text-lg text-brand-primary mb-1">{item.name}</h4>
                        <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-brand-primary/40 mb-2">{item.category}</span>
                        <span className="font-sans text-sm font-bold text-brand-primary opacity-80">${item.price.toFixed(2)}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 border-y border-brand-primary/5 py-8">
                  <input type="text" placeholder="Gift card or discount code" className="flex-grow bg-brand-ivory border-none rounded px-5 py-3 font-sans text-sm focus:ring-1 focus:ring-brand-gold/30" />
                  <button className="bg-brand-primary/5 text-brand-primary/60 px-6 py-3 rounded font-sans text-[10px] font-bold uppercase tracking-widest hover:bg-brand-primary/10 transition-colors">Apply</button>
                </div>

                <div className="space-y-3 font-sans text-sm text-brand-primary/60">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-brand-primary font-bold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-brand-primary font-bold">Complimentary</span>
                  </div>
                  <div className="flex justify-between border-t border-brand-primary/5 pt-6 mt-4">
                    <span className="font-serif text-2xl text-brand-primary">Total</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-brand-primary/30">USD</span>
                      <span className="font-serif text-3xl text-brand-primary">${subtotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[10px] font-bold text-brand-primary/20 justify-center mt-2 uppercase tracking-[0.2em]">
                  <Lock size={12} />
                  <span>Secure Checkout</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="w-full py-10 text-center text-brand-primary/30 text-[10px] font-bold uppercase tracking-widest border-t border-brand-primary/5 mt-auto">
        © 2024 Aaranya Botanical Wisdom. Secure encrypted connection.
      </footer>
    </div>
  );
}
