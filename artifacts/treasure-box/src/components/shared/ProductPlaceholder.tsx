import { motion } from "framer-motion";
import { Link } from "wouter";

export function ProductPlaceholder({ name, className = "" }: { name: string, className?: string }) {
  return (
    <div className={`w-full aspect-square flex items-center justify-center p-6 text-center bg-card border border-border relative overflow-hidden group ${className}`}>
      {/* Subtle gold noise/gradient background */}
      <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500 gold-gradient mix-blend-overlay"></div>
      
      <div className="relative z-10 font-serif text-xl lg:text-2xl text-white/50 tracking-wider">
        <div className="text-primary/40 mb-2 font-mono text-xs uppercase tracking-[0.2em]">Treasure Box</div>
        {name}
      </div>
    </div>
  );
}
