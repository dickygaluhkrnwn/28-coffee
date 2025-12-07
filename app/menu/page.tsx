"use client";

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Search, Coffee, Utensils, Star, Info, Sparkles, GlassWater, Zap, Soup } from 'lucide-react';
import { menuItems } from '../data/menuData'; // Import data dari file terpisah

const categories = [
  { id: 'all', label: 'All Menu', icon: <Star size={16} /> },
  { id: 'signature', label: 'Signature', icon: <Sparkles size={16} /> },
  { id: 'coffee', label: 'Coffee', icon: <Coffee size={16} /> },
  { id: 'non-coffee', label: 'Non Coffee', icon: <GlassWater size={16} /> },
  { id: 'bottle', label: 'Bottle & Can', icon: <Soup size={16} /> }, 
  { id: 'food', label: 'Main Course', icon: <Utensils size={16} /> },
  { id: 'snack', label: 'Snacks & Dessert', icon: <Zap size={16} /> },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter Logic: Category + Search
  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      // Logic Khusus untuk kategori Bottle & Can (digabung)
      const isBottleOrCan = activeCategory === 'bottle' ? (item.category === 'bottle' || item.category === 'can') : false;
      
      const matchesCategory = activeCategory === 'all' 
                              || (activeCategory === 'bottle' ? isBottleOrCan : item.category === activeCategory);
      
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.desc?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-[var(--color-coffee-950)] text-[var(--color-cream-50)] selection:bg-[var(--color-gold-500)] selection:text-white">
      <Navbar />
      
      {/* HEADER SECTION */}
      <section className="relative pt-40 pb-16 px-4 overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[var(--color-gold-500)]/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="container mx-auto text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-bold mb-4"
          >
            Our Menu.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-[var(--color-cream-200)]/70 text-lg max-w-2xl mx-auto"
          >
            Dari kopi signature hingga makanan berat yang mengenyangkan. 
            Dibuat untuk menemani produktivitas dan momen santaimu.
          </motion.p>
        </div>
      </section>

      {/* FILTER & SEARCH BAR (Sticky) */}
      <section className="sticky top-20 z-40 bg-[var(--color-coffee-950)]/80 backdrop-blur-xl border-y border-white/5 py-4 px-4">
        <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Categories (Scrollable on mobile) */}
          <div className="flex overflow-x-auto pb-2 lg:pb-0 gap-2 w-full lg:w-auto no-scrollbar mask-gradient">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all duration-300 whitespace-nowrap border ${
                  activeCategory === cat.id
                    ? 'bg-[var(--color-gold-500)] text-black border-[var(--color-gold-500)] shadow-[0_0_20px_rgba(212,154,29,0.3)]'
                    : 'bg-transparent text-[var(--color-cream-200)] border-white/10 hover:border-white/30 hover:bg-white/5'
                }`}
              >
                {cat.icon}
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-cream-200)]/50 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Cari kopi, snack..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2.5 text-sm text-[var(--color-cream-50)] focus:outline-none focus:border-[var(--color-gold-500)] focus:bg-white/10 transition-all placeholder:text-[var(--color-cream-200)]/30"
            />
          </div>
        </div>
      </section>

      {/* MENU GRID */}
      <section className="container mx-auto px-4 py-12 min-h-[50vh]">
        
        {filteredItems.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-[var(--color-cream-200)]/50 text-xl">Menu tidak ditemukan.</p>
            <button onClick={() => {setSearchQuery(''); setActiveCategory('all')}} className="mt-4 text-[var(--color-gold-500)] hover:underline">Reset Filter</button>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  className="group bg-[var(--color-coffee-900)] rounded-3xl overflow-hidden border border-white/5 hover:border-[var(--color-gold-500)]/30 transition-all duration-500 hover:shadow-xl flex flex-col"
                >
                  {/* Image Area */}
                  <div className="h-56 bg-[var(--color-coffee-800)] relative overflow-hidden flex-shrink-0">
                    {/* Badge Best Seller */}
                    {item.isBestSeller && (
                      <div className="absolute top-3 left-3 z-20 bg-[var(--color-gold-500)] text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                        Best Seller
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-coffee-900)] via-transparent to-transparent z-10 opacity-60" />
                    
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.parentElement!.classList.add('flex', 'items-center', 'justify-center');
                        e.currentTarget.parentElement!.innerHTML = `<span class="text-[var(--color-cream-200)]/20 text-xs flex flex-col items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg> No Image</span>`;
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="mb-3">
                      <h3 className="font-serif text-xl font-bold text-[var(--color-cream-50)] leading-tight group-hover:text-[var(--color-gold-400)] transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-[var(--color-cream-200)]/60 text-xs mt-2 line-clamp-2 min-h-[2.5em]">
                        {item.desc || "Menu spesial dari 28 Coffee."}
                      </p>
                    </div>

                    <div className="mt-auto pt-4 border-t border-white/5 flex justify-between items-center">
                      <span className="text-lg font-bold text-[var(--color-gold-500)]">
                        {item.price === "-" ? "Ask Staff" : item.price}
                      </span>
                      <button className="w-8 h-8 rounded-full bg-white/5 hover:bg-[var(--color-gold-500)] hover:text-black flex items-center justify-center transition-colors text-[var(--color-cream-200)]">
                        <Info size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
      
      <Footer />
    </main>
  );
}