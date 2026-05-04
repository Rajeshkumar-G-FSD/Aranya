/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/Home';
import { CollectionsPage } from './pages/Collections';
import { ProductDetailPage } from './pages/ProductDetail';
import { CheckoutPage } from './pages/Checkout';
import { AboutPage } from './pages/About';
import { CartProvider } from './CartContext';

export default function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout><HomePage /></Layout>} />
          <Route path="/about" element={<Layout><AboutPage /></Layout>} />
          <Route path="/collections" element={<Layout><CollectionsPage /></Layout>} />
          <Route path="/botanicals" element={<Layout><CollectionsPage /></Layout>} />
          <Route path="/product/radiance-elixir" element={<Layout><ProductDetailPage /></Layout>} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}
