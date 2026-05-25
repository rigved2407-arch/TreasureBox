import { Link } from "wouter";
import { useGetCart } from "@workspace/api-client-react";
import { getCartSessionId } from "@/lib/cart-utils";
import logoImg from "@assets/WhatsApp_Image_2026-05-25_at_14.37.35_1779703467165.jpeg";
import wordmarkImg from "@assets/WhatsApp_Image_2026-05-25_at_14.37.36_1779703473813.jpeg";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";

export function RootLayout({ children }: { children: React.ReactNode }) {
  const sessionId = getCartSessionId();
  const { data: cart } = useGetCart({ sessionId }, { query: { enabled: !!sessionId } });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const itemCount = cart?.itemCount || 0;

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground overflow-x-hidden font-sans">
      {/* Announcement Bar */}
      <div className="w-full bg-primary text-primary-foreground py-2 text-center text-xs tracking-widest font-mono uppercase">
        Free worldwide shipping on orders over $5,000
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-foreground p-2">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo area */}
          <Link href="/" className="flex items-center gap-4 z-50">
            <img src={logoImg} alt="Treasure Box" className="h-10 w-10 rounded-full border border-primary/30" />
            <img src={wordmarkImg} alt="Treasure Box" className="h-6 hidden sm:block object-contain" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-mono tracking-widest uppercase">
            <Link href="/shop" className="hover:text-primary transition-colors">Shop All</Link>
            <Link href="/category/chains" className="hover:text-primary transition-colors">Chains</Link>
            <Link href="/category/watches" className="hover:text-primary transition-colors">Watches</Link>
            <Link href="/custom" className="hover:text-primary transition-colors text-primary">Custom Pieces</Link>
            <Link href="/about" className="hover:text-primary transition-colors">About</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative p-2 hover:text-primary transition-colors">
              <ShoppingBag size={24} />
              {itemCount > 0 && (
                <Badge className="absolute top-0 right-0 h-5 w-5 p-0 flex items-center justify-center bg-primary text-primary-foreground rounded-full text-[10px]">
                  {itemCount}
                </Badge>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-b border-border bg-background overflow-hidden"
            >
              <div className="flex flex-col p-4 space-y-4 font-mono tracking-widest uppercase text-sm">
                <Link href="/shop" className="p-2 border-b border-border/50" onClick={() => setMobileMenuOpen(false)}>Shop All</Link>
                <Link href="/category/chains" className="p-2 border-b border-border/50" onClick={() => setMobileMenuOpen(false)}>Chains</Link>
                <Link href="/category/watches" className="p-2 border-b border-border/50" onClick={() => setMobileMenuOpen(false)}>Watches</Link>
                <Link href="/custom" className="p-2 border-b border-border/50 text-primary" onClick={() => setMobileMenuOpen(false)}>Custom Pieces</Link>
                <Link href="/about" className="p-2" onClick={() => setMobileMenuOpen(false)}>About</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col w-full">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-20 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <img src={wordmarkImg} alt="Treasure Box" className="h-8 mb-6 object-contain" />
              <p className="text-muted-foreground max-w-sm mb-6 font-mono text-sm leading-relaxed">
                Where the streets meet the safe. Unapologetic luxury, bold designs, and uncompromising quality.
              </p>
            </div>
            <div>
              <h4 className="font-serif text-xl mb-4 text-white">Explore</h4>
              <ul className="space-y-2 font-mono text-sm tracking-wide text-muted-foreground">
                <li><Link href="/shop" className="hover:text-primary transition-colors">Shop All</Link></li>
                <li><Link href="/category/chains" className="hover:text-primary transition-colors">Chains</Link></li>
                <li><Link href="/custom" className="hover:text-primary transition-colors">Custom Designs</Link></li>
                <li><Link href="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif text-xl mb-4 text-white">Support</h4>
              <ul className="space-y-2 font-mono text-sm tracking-wide text-muted-foreground">
                <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
                <li><Link href="/shipping" className="hover:text-primary transition-colors">Shipping & Returns</Link></li>
                <li><Link href="/care" className="hover:text-primary transition-colors">Jewelry Care</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Treasure Box Jewelers. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <img src={logoImg} alt="TB" className="h-6 w-6 rounded-full grayscale opacity-50" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}