import { Product } from "@workspace/api-client-react";
import { Link } from "wouter";
import { ProductPlaceholder } from "./ProductPlaceholder";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export function ProductCard({ product }: { product: Product }) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const image = product.images?.[0];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.4 }}
      className="group flex flex-col relative"
    >
      <Link href={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-card border border-border mb-4">
        {product.badge && (
          <Badge className="absolute top-3 left-3 z-10 bg-primary text-primary-foreground font-mono rounded-none uppercase text-[10px] tracking-widest px-2 py-1">
            {product.badge}
          </Badge>
        )}
        
        {image ? (
          <img 
            src={image} 
            alt={product.name} 
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <ProductPlaceholder name={product.name} />
        )}
        
        {/* Hover overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </Link>
      
      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-start gap-4">
          <Link href={`/product/${product.id}`}>
            <h3 className="font-serif text-lg text-white group-hover:text-primary transition-colors line-clamp-1">{product.name}</h3>
          </Link>
          <div className="flex flex-col items-end whitespace-nowrap">
            <span className="font-mono text-primary text-sm tracking-widest">{formatPrice(product.price)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="font-mono text-muted-foreground text-xs line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
        </div>
        <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">{product.category}</p>
      </div>
    </motion.div>
  );
}