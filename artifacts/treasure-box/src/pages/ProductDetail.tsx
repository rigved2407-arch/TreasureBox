import { useState } from "react";
import { useParams, Link } from "wouter";
import { motion } from "framer-motion";
import { 
  useGetProduct, 
  useAddToCart, 
  useGetRandomProducts,
  getGetProductQueryKey
} from "@workspace/api-client-react";
import { getCartSessionId } from "@/lib/cart-utils";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { ProductPlaceholder } from "@/components/shared/ProductPlaceholder";
import { ProductCard } from "@/components/shared/ProductCard";
import { ChevronRight, ChevronLeft, Minus, Plus } from "lucide-react";

export function ProductDetail() {
  const { id } = useParams();
  const productId = parseInt(id || "0", 10);
  const { toast } = useToast();

  const { data: product, isLoading } = useGetProduct(productId, { 
    query: { enabled: !!productId, queryKey: getGetProductQueryKey(productId) } 
  });

  const { data: related = [] } = useGetRandomProducts({ limit: 4 });

  const addToCart = useAddToCart();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const handleAddToCart = () => {
    if (!product) return;
    const sessionId = getCartSessionId();
    
    addToCart.mutate({
      data: {
        sessionId,
        productId: product.id,
        quantity
      }
    }, {
      onSuccess: () => {
        toast({
          title: "Added to Vault",
          description: `${quantity}x ${product.name} added to your cart.`,
        });
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Could not add item to cart.",
          variant: "destructive"
        });
      }
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-background"><div className="animate-pulse w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin"></div></div>;
  }

  if (!product) {
    return <div className="min-h-screen flex items-center justify-center bg-background text-white font-serif text-2xl">Piece not found.</div>;
  }

  const images = product.images?.length ? product.images : [];

  return (
    <div className="w-full bg-background min-h-screen pt-8 pb-24">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-muted-foreground uppercase">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link href={`/category/${product.category}`} className="hover:text-primary transition-colors">{product.category}</Link>
          <ChevronRight size={12} />
          <span className="text-white truncate">{product.name}</span>
        </div>
      </div>

      {/* Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        
        {/* Images */}
        <div className="flex flex-col gap-4">
          <div className="relative aspect-square bg-card border border-border overflow-hidden">
            {images.length > 0 ? (
              <img 
                src={images[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            ) : (
              <ProductPlaceholder name={product.name} />
            )}
            
            {product.badge && (
              <div className="absolute top-4 left-4 bg-primary text-black font-mono text-xs uppercase tracking-widest px-3 py-1 z-10">
                {product.badge}
              </div>
            )}
          </div>
          
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`aspect-square border ${i === activeImage ? 'border-primary' : 'border-border opacity-60 hover:opacity-100'} transition-all overflow-hidden`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col pt-4">
          <h1 className="font-serif text-4xl lg:text-5xl text-white mb-6 uppercase tracking-wider leading-tight">
            {product.name}
          </h1>
          
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono text-2xl text-primary tracking-widest">{formatPrice(product.price)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="font-mono text-lg text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          <div className="prose prose-invert max-w-none font-mono text-sm tracking-wide text-muted-foreground mb-10 leading-relaxed">
            <p>{product.description || "An exceptional piece crafted with the finest materials."}</p>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-10 border-y border-border py-6">
            {product.material && (
              <div>
                <span className="block text-xs uppercase tracking-widest text-muted-foreground mb-1">Material</span>
                <span className="font-mono text-white text-sm">{product.material}</span>
              </div>
            )}
            {product.weight && (
              <div>
                <span className="block text-xs uppercase tracking-widest text-muted-foreground mb-1">Weight</span>
                <span className="font-mono text-white text-sm">{product.weight}</span>
              </div>
            )}
            <div>
              <span className="block text-xs uppercase tracking-widest text-muted-foreground mb-1">Status</span>
              <span className={`font-mono text-sm ${product.inStock ? "text-primary" : "text-destructive"}`}>
                {product.inStock ? "IN STOCK" : "MADE TO ORDER"}
              </span>
            </div>
          </div>

          {/* Add to cart */}
          <div className="flex flex-col gap-6 mt-auto">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs tracking-widest uppercase text-muted-foreground">Quantity</span>
              <div className="flex items-center border border-border h-12 w-32">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="flex-1 flex items-center justify-center text-muted-foreground hover:text-white transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="font-mono text-white w-10 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="flex-1 flex items-center justify-center text-muted-foreground hover:text-white transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <Button 
              onClick={handleAddToCart}
              disabled={addToCart.isPending || !product.inStock}
              className="w-full h-14 bg-primary text-black rounded-none font-mono text-lg tracking-widest uppercase hover:bg-white hover:text-black transition-all hover-gold-glow"
            >
              {addToCart.isPending ? "Adding..." : !product.inStock ? "Out of Stock" : "Add to Vault"}
            </Button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 border-t border-border">
          <h2 className="font-serif text-3xl text-white mb-12 uppercase tracking-widest text-center">Complete The Look</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {related.map(r => (
              <ProductCard key={r.id} product={r} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}