"use client";

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  className = '', 
  variant = 'primary', 
  ...props 
}) => {
  // Styles Tailwind v4 (menggunakan variable CSS yang sudah kita set di globals.css)
  const baseStyles = "relative overflow-hidden px-8 py-4 rounded-full font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-3 z-10 cursor-pointer";
  
  const variants = {
    primary: "bg-[var(--color-gold-500)] text-white shadow-lg hover:shadow-[var(--color-gold-500)]/40 border border-white/10",
    secondary: "bg-[var(--color-cream-100)] text-[var(--color-coffee-950)] hover:bg-white shadow-md",
    outline: "bg-transparent border-2 border-[var(--color-cream-200)]/30 text-[var(--color-cream-100)] hover:border-[var(--color-gold-400)] hover:text-[var(--color-gold-400)] backdrop-blur-sm",
    ghost: "bg-transparent text-[var(--color-cream-200)] hover:text-white hover:bg-white/5"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95, y: 0 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {/* Efek Kilauan (Shimmer) khusus varian Primary */}
      {variant === 'primary' && (
        <span className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-0" />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
};