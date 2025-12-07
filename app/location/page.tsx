"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { MapPin, Clock, Phone, Wifi, Car, BatteryCharging, Wind, Music, ArrowUpRight, Accessibility, CreditCard } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function LocationPage() {
  const facilities = [
    { icon: <Wifi className="w-5 h-5" />, label: "High-Speed WiFi" },
    { icon: <BatteryCharging className="w-5 h-5" />, label: "Power Outlets (Laptop Friendly)" },
    { icon: <Car className="w-5 h-5" />, label: "Area Parkir Luas (Mobil/Motor)" },
    { icon: <Wind className="w-5 h-5" />, label: "Area Outdoor & Indoor AC" },
    { icon: <Music className="w-5 h-5" />, label: "Live Music Performance" },
    { icon: <Accessibility className="w-5 h-5" />, label: "Toilet Aksesibel Kursi Roda" },
    { icon: <MapPin className="w-5 h-5" />, label: "Toilet Bersih" },
    { icon: <CreditCard className="w-5 h-5" />, label: "Debit/Credit/QRIS/NFC Ready" },
  ];

  const openingHours = [
    { day: "Senin", hours: "24 Jam" },
    { day: "Selasa", hours: "24 Jam" },
    { day: "Rabu", hours: "24 Jam" },
    { day: "Kamis", hours: "24 Jam" },
    { day: "Jumat", hours: "24 Jam" },
    { day: "Sabtu", hours: "24 Jam" },
    { day: "Minggu", hours: "24 Jam" },
  ];

  return (
    <main className="min-h-screen bg-[var(--color-coffee-950)] text-[var(--color-cream-50)] selection:bg-[var(--color-gold-500)] selection:text-white">
      <Navbar />

      <div className="container mx-auto px-4 pt-32 pb-20">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Left: Info Text */}
          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <h1 className="text-5xl md:text-7xl font-serif font-bold leading-[0.9]">
                Visit<br/>
                <span className="text-[var(--color-gold-500)]">28 Coffee.</span>
              </h1>
              <p className="text-[var(--color-cream-200)]/60 text-lg max-w-md">
                Terletak di Pedak, Sinduharjo. Tempat yang tenang untuk bekerja, nyaman untuk bersantai, dan selalu terbuka untukmu kapan saja.
              </p>
            </motion.div>

            {/* Info Cards */}
            <div className="space-y-8">
              {/* Address */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="group border-b border-white/10 pb-6 hover:border-[var(--color-gold-500)]/50 transition-colors"
              >
                <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2 flex items-center gap-2">
                  <MapPin size={14}/> Alamat Lengkap
                </h3>
                <p className="text-xl font-medium leading-relaxed group-hover:text-[var(--color-gold-200)] transition-colors font-serif">
                  7CR5+4P Sinduharjo,<br/>
                  Kabupaten Sleman,<br/>
                  Daerah Istimewa Yogyakarta
                </p>
              </motion.div>

              {/* Hours */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="group border-b border-white/10 pb-6 hover:border-[var(--color-gold-500)]/50 transition-colors"
              >
                <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2 flex items-center gap-2">
                  <Clock size={14}/> Jam Operasional
                </h3>
                <div className="flex justify-between items-center mb-4">
                  <p className="text-xl font-medium group-hover:text-[var(--color-gold-200)] transition-colors">Setiap Hari</p>
                  <span className="bg-[var(--color-gold-500)] text-black px-3 py-1 rounded text-sm font-bold animate-pulse">BUKA 24 JAM</span>
                </div>
                {/* Detailed Hours Dropdown (Optional visual) */}
                <div className="grid grid-cols-2 gap-2 text-sm text-[var(--color-cream-200)]/50">
                   {openingHours.map((item, idx) => (
                     <div key={idx} className="flex justify-between border-b border-white/5 pb-1">
                       <span>{item.day}</span>
                       <span>{item.hours}</span>
                     </div>
                   ))}
                </div>
              </motion.div>

              {/* Contact */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="group border-b border-white/10 pb-6 hover:border-[var(--color-gold-500)]/50 transition-colors"
              >
                <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2 flex items-center gap-2">
                  <Phone size={14}/> Hubungi Kami
                </h3>
                <div className="flex justify-between items-center flex-wrap gap-4">
                  <p className="text-xl font-medium group-hover:text-[var(--color-gold-200)] transition-colors">
                    0882-0083-09661
                  </p>
                  <div className="flex gap-2">
                    <a href="https://wa.me/62882008309661" target="_blank">
                      <Button variant="outline" className="px-4 py-2 text-xs border-[var(--color-gold-500)] text-[var(--color-gold-500)] hover:bg-[var(--color-gold-500)] hover:text-black">
                        WhatsApp <ArrowUpRight size={14} />
                      </Button>
                    </a>
                  </div>
                </div>
                <p className="text-xs text-[var(--color-cream-200)]/40 mt-2">
                  Menerima reservasi tempat untuk kelompok, tugas, atau acara.
                </p>
              </motion.div>
            </div>

            {/* Facilities Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-6">Fasilitas & Layanan</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {facilities.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-[var(--color-cream-200)]/80 bg-white/5 p-3 rounded-lg border border-white/5 hover:border-[var(--color-gold-500)]/30 transition-colors">
                    <div className="text-[var(--color-gold-500)]">{item.icon}</div>
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Map & Visuals */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] lg:h-auto rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl shadow-black/50 group"
          >
            {/* Dark Mode Map Filter */}
            <div className="absolute inset-0 bg-[var(--color-coffee-900)]/20 pointer-events-none z-10 mix-blend-multiply" />
            
            {/* Google Maps Embed */}
            {/* Tips: Ganti URL src di bawah ini dengan URL Embed Map asli dari Google Maps untuk akurasi 100% */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.7530340273584!2d110.40675697319315!3d-7.709628476368134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5f1f5de509bf%3A0x9f6ecd63835136bd!2s28%20Coffee%20Jakal%20Km%2011!5e0!3m2!1sid!2sid!4v1765148511435!5m2!1sid!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(85%)' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full opacity-80 group-hover:opacity-100 transition-opacity duration-700"
            ></iframe>

            {/* Overlay Card */}
            <div className="absolute bottom-8 left-8 right-8 bg-[var(--color-coffee-950)]/90 backdrop-blur-xl p-6 rounded-2xl border border-white/10 z-20 shadow-xl">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest mb-1">Navigate</p>
                  <p className="font-serif text-xl font-bold text-white">Get Directions</p>
                </div>
                <a 
                  href="https://maps.app.goo.gl/..." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-[var(--color-gold-500)] p-3 rounded-full text-black cursor-pointer hover:bg-white transition-colors"
                >
                  <ArrowUpRight size={24} />
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
      
      <Footer />
    </main>
  );
}