"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Wifi, Clock, ArrowUpRight, Coffee, Music, MapPin, Star, Zap } from 'lucide-react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { Button } from './components/ui/Button';
import Link from 'next/link';

export default function Home() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const xLeft = useTransform(scrollYProgress, [0, 1], [-100, 0]);
  const xRight = useTransform(scrollYProgress, [0, 1], [100, 0]);

  return (
    <main className="min-h-screen bg-[var(--color-coffee-950)] text-[var(--color-cream-50)] selection:bg-[var(--color-gold-500)] selection:text-white overflow-x-hidden">
      <Navbar />

      {/* --- SECTION 1: CINEMATIC HERO --- */}
      <section className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden">
        
        {/* Background Image Parallax */}
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
            style={{ backgroundImage: "url('/images/suasana-utama.jpg')" }} 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[var(--color-coffee-950)]" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <p className="text-[var(--color-gold-400)] text-sm md:text-base tracking-[0.3em] uppercase font-bold mb-4">
              Est. Yogyakarta
            </p>
            <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-serif font-bold leading-none tracking-tighter text-white mix-blend-overlay opacity-90">
              28 COFFEE
            </h1>
            <h2 className="text-2xl md:text-4xl font-light text-[var(--color-cream-100)] mt-2 italic font-serif">
              The Sanctuary that Never Sleeps.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-12 flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <div className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-md">
                <Clock className="w-5 h-5 text-[var(--color-gold-500)]" />
                <span className="text-sm font-bold tracking-wider">OPEN 24 HOURS</span>
            </div>
            <div className="w-px h-8 bg-white/20 hidden md:block"></div>
            <p className="max-w-md text-[var(--color-cream-200)] text-sm md:text-base leading-relaxed">
              Ruang di mana kreativitas bertemu kenyamanan. Dari kopi pagi hingga inspirasi tengah malam.
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white to-transparent"></div>
        </motion.div>
      </section>

      {/* --- SECTION 2: INFINITE MARQUEE --- */}
      <div className="relative py-6 bg-[var(--color-gold-500)] overflow-hidden rotate-1 scale-105 z-20 border-y-4 border-black">
        <div className="flex whitespace-nowrap animate-float">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center mx-4">
              <span className="text-black font-black text-2xl md:text-4xl uppercase italic tracking-tighter">
                COFFEE • LIVE MUSIC • WORKSPACE • 24 HOURS • 
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* --- SECTION 3: THE DUALITY (Work vs Play) --- */}
      <section className="py-24 px-4 container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Part 1: WORK (Sticky Content) */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8 order-2 lg:order-1"
          >
            <div className="inline-block p-3 rounded-2xl bg-[var(--color-coffee-800)] text-[var(--color-gold-400)]">
              <Wifi size={32} />
            </div>
            <h3 className="text-4xl md:text-6xl font-serif font-bold leading-tight">
              Focus Mode: <br/><span className="text-[var(--color-gold-500)]">On.</span>
            </h3>
            <p className="text-lg text-[var(--color-cream-200)]/70 leading-relaxed">
              Deadline skripsi? Remote working? Atau sekadar butuh ketenangan membaca buku? 
              Dengan <strong>WiFi kencang</strong> dan colokan di setiap sudut, produktivitasmu tak akan terganggu.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-[var(--color-cream-100)]">
                <div className="h-2 w-2 rounded-full bg-[var(--color-gold-500)]" /> Quiet Indoor Area
              </li>
              <li className="flex items-center gap-3 text-[var(--color-cream-100)]">
                <div className="h-2 w-2 rounded-full bg-[var(--color-gold-500)]" /> Ergonomic Seating
              </li>
              <li className="flex items-center gap-3 text-[var(--color-cream-100)]">
                <div className="h-2 w-2 rounded-full bg-[var(--color-gold-500)]" /> Power Outlet Everywhere
              </li>
            </ul>
          </motion.div>

          {/* Image 1 */}
          <div className="relative h-[500px] w-full rounded-t-[10rem] rounded-b-xl overflow-hidden border border-white/10 order-1 lg:order-2 group">
             <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                  style={{ backgroundImage: "url('/images/suasana-indoor.jpg')" }} />
             <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/20 to-transparent my-24" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Image 2 */}
          <div className="relative h-[500px] w-full rounded-b-[10rem] rounded-t-xl overflow-hidden border border-white/10 group">
             <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                  style={{ backgroundImage: "url('/images/suasana-livemusic.jpg')" }} />
             <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
          </div>

          {/* Part 2: PLAY */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="inline-block p-3 rounded-2xl bg-[var(--color-coffee-800)] text-[var(--color-gold-400)]">
              <Music size={32} />
            </div>
            <h3 className="text-4xl md:text-6xl font-serif font-bold leading-tight">
              Vibe Mode: <br/><span className="text-[var(--color-gold-500)]">Alive.</span>
            </h3>
            <p className="text-lg text-[var(--color-cream-200)]/70 leading-relaxed">
              Saat malam tiba, suasana berubah. Nikmati <strong>Live Music</strong> pilihan, 
              bercengkrama dengan teman di area outdoor yang sejuk, dan rasakan energi malam Jogja.
            </p>
            <div className="flex flex-wrap gap-4">
               <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-bold flex items-center gap-2">
                  <Star size={16} className="text-yellow-500"/> Acoustic Night
               </div>
               <div className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-bold flex items-center gap-2">
                  <Star size={16} className="text-yellow-500"/> Band Performance
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- SECTION 4: SIGNATURE MENU (Banana Series) --- */}
      <section ref={targetRef} className="relative py-32 overflow-hidden bg-[var(--color-coffee-900)]">
        
        {/* Decorative Background */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
           <div className="absolute top-10 left-10 text-[20rem] font-serif font-bold leading-none">28</div>
           <div className="absolute bottom-10 right-10 text-[20rem] font-serif font-bold leading-none">28</div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[var(--color-gold-500)] font-bold tracking-widest uppercase mb-4">Taste The Uniqueness</h2>
            <h3 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">Banana Series</h3>
            <p className="text-[var(--color-cream-200)]/60 text-lg">
              Perpaduan unik rasa pisang dengan kopi arabika pilihan. Manis, creamy, dan bikin nagih. Salah satu signature terbaik kami.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 - Left */}
            <motion.div style={{ x: xLeft, opacity }} className="bg-[var(--color-coffee-950)] p-6 rounded-3xl border border-white/5 group hover:border-[var(--color-gold-500)]/50 transition-colors flex flex-col">
              <div className="h-64 rounded-2xl overflow-hidden mb-6 bg-black/20">
                <img src="/images/menu/choco-banana-frappe.jpg" alt="Choco Banana Frappe" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="mb-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-bold text-white leading-tight">Choco Banana Frappe</h4>
                  <span className="text-[var(--color-gold-500)] font-bold text-lg">37k</span>
                </div>
                <p className="text-sm text-[var(--color-cream-200)]/50">Chocolate + Banana + Frappe</p>
              </div>
              <Link href="/menu" className="mt-auto">
                <Button variant="outline" className="w-full border-[var(--color-gold-500)] text-[var(--color-gold-500)] hover:bg-[var(--color-gold-500)] hover:text-white">Order</Button>
              </Link>
            </motion.div>

            {/* Card 2 - Center (Highlighted) */}
            <div className="bg-[var(--color-coffee-800)] p-8 rounded-[2.5rem] border border-[var(--color-gold-500)] shadow-[0_0_50px_-12px_rgba(212,154,29,0.25)] relative transform md:-translate-y-12 flex flex-col">
              <div className="absolute top-4 right-4 bg-[var(--color-gold-500)] text-black text-xs font-bold px-3 py-1 rounded-full uppercase">Must Try</div>
              <div className="h-72 rounded-2xl overflow-hidden mb-8 bg-black/20">
                <img src="/images/menu/velvet-banana-frappe.jpg" alt="Velvet Banana Frappe" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="text-center mt-auto">
                <h4 className="text-2xl font-serif font-bold text-white mb-2">Velvet Banana Frappe</h4>
                <p className="text-sm text-[var(--color-cream-100)] mb-6">Red Velvet Coffee Blend with Banana Flavour</p>
                <div className="text-[var(--color-gold-400)] font-bold text-3xl mb-6">38k</div>
                <Link href="/menu">
                  {/* Button diperbaiki warnanya agar kontras */}
                  <Button variant="secondary" className="w-full bg-white text-[var(--color-coffee-950)] hover:bg-[var(--color-gold-500)] hover:text-white border-0 font-bold">
                    Order Now
                  </Button>
                </Link>
              </div>
            </div>

            {/* Card 3 - Right */}
            <motion.div style={{ x: xRight, opacity }} className="bg-[var(--color-coffee-950)] p-6 rounded-3xl border border-white/5 group hover:border-[var(--color-gold-500)]/50 transition-colors flex flex-col">
              <div className="h-64 rounded-2xl overflow-hidden mb-6 bg-black/20">
                <img src="/images/menu/pandan-banana-latte.jpg" alt="Pandan Banana Latte" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="mb-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-bold text-white leading-tight">Pandan Banana Latte</h4>
                  <span className="text-[var(--color-gold-500)] font-bold text-lg">28k</span>
                </div>
                <p className="text-sm text-[var(--color-cream-200)]/50">Pandan + Banana + Latte</p>
              </div>
              <Link href="/menu" className="mt-auto">
                <Button variant="outline" className="w-full border-[var(--color-gold-500)] text-[var(--color-gold-500)] hover:bg-[var(--color-gold-500)] hover:text-white">Order</Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SECTION 5: CTA LOCATION --- */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/suasana-outdoor.jpg')] bg-cover bg-center opacity-10 blur-sm"></div>
        <div className="container mx-auto relative z-10">
          <div className="bg-[var(--color-coffee-950)]/80 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 md:p-20 text-center">
            <h2 className="text-4xl md:text-7xl font-serif font-bold mb-8">
              Come for the Coffee,<br/> Stay for the Vibe.
            </h2>
            <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 mb-12 text-[var(--color-cream-200)]">
               <div className="flex items-center gap-2"><MapPin className="text-[var(--color-gold-500)]"/> Pedak, Sinduharjo, Sleman</div>
               <div className="hidden md:block text-[var(--color-gold-500)]">•</div>
               <div className="flex items-center gap-2"><Zap className="text-[var(--color-gold-500)]"/> Free High-Speed WiFi</div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/location">
                <Button variant="primary" className="h-14 px-10 text-lg rounded-full">
                  Get Directions <ArrowUpRight />
                </Button>
              </Link>
              <Link href="/menu">
                <Button variant="outline" className="h-14 px-10 text-lg rounded-full border-white/20 hover:bg-white hover:text-black">
                  Explore Full Menu
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}