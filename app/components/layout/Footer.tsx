import React from 'react';
import { Instagram, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-coffee-950)] text-[var(--color-cream-100)] py-12 border-t border-[var(--color-coffee-800)]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Brand Info */}
          <div className="text-center md:text-left space-y-2">
            <h3 className="font-serif text-2xl font-bold tracking-wider">28 Coffee</h3>
            <p className="text-[var(--color-coffee-300)] text-sm max-w-xs">
              Your 24/7 Sanctuary in Jogja.
              <br/>Ngopi, nugas, dan santai tanpa batas waktu.
            </p>
          </div>

          {/* Quick Links / Socials */}
          <div className="flex items-center gap-6">
            <a href="https://wa.me/62882008309661" target="_blank" className="hover:text-[var(--color-gold-500)] transition-colors flex items-center gap-2 text-sm">
                <Phone size={18} /> <span>0882-0083-09661</span>
            </a>
            <a href="#" className="hover:text-[var(--color-gold-500)] transition-colors"><Instagram size={20} /></a>
            <a href="https://maps.app.goo.gl/..." target="_blank" className="hover:text-[var(--color-gold-500)] transition-colors"><MapPin size={20} /></a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[var(--color-coffee-900)] text-center text-xs text-[var(--color-coffee-400)]">
          <p>&copy; {currentYear} 28 Coffee. All rights reserved.</p>
          <p className="mt-1">Pedak, Sinduharjo, Kec. Ngaglik, Sleman, DIY 55581</p>
        </div>
      </div>
    </footer>
  );
}