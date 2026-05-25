import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  useGetCart, 
  useUpdateCartItem, 
  useRemoveCartItem,
  getGetCartQueryKey
} from "@workspace/api-client-react";
import { getCartSessionId } from "@/lib/cart-utils";
import { Button } from "@/components/ui/button";
import { ProductPlaceholder } from "@/components/shared/ProductPlaceholder";
import { Trash2, Minus, Plus, ArrowRight } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

export function CartPage() {
  const [, setLocation] = useLocation();
  const sessionId = getCartSessionId();
  const queryClient = useQueryClient();

  const { data: cart, isLoading } = useGetCart({ sessionId }, {
    query: { enabled: !!sessionId, queryKey: getGetCartQueryKey({ sessionId }) }
  });

  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveCartItem();

  const handleUpdateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    updateItem.mutate({
      id: itemId,
      data: { quantity: newQuantity }
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId }) });
      }
    });
  };

  const handleRemove = (itemId: number) => {
    removeItem.mutate({ id: itemId }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCartQueryKey({ sessionId }) });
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

  const items = cart?.items || [];
  const isEmpty = items.length === 0;

  return (
    <div className="w-full bg-background min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl md:text-5xl text-white mb-12 uppercase tracking-wider text-center border-b border-border pb-8">
          Your Vault
        </h1>

        {isEmpty ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-24 h-24 border border-border flex items-center justify-center mb-8 bg-card rounded-full">
              <span className="font-serif text-3xl text-primary">0</span>
            </div>
            <h2 className="font-serif text-2xl text-white mb-4 uppercase tracking-widest">Your vault is empty</h2>
            <p className="font-mono text-muted-foreground mb-8">Secure some pieces before they're gone.</p>
            <Link href="/shop">
              <Button className="bg-primary text-black rounded-none px-12 py-6 font-mono tracking-widest uppercase hover:bg-white transition-colors">
                Explore The Collection
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            
            {/* Items List */}
            <div className="lg:col-span-2 flex flex-col gap-8">
              <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-border font-mono text-xs uppercase tracking-widest text-muted-foreground">
                <div className="col-span-6">Piece</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
                <div className="col-span-1"></div>
              </div>

              <AnimatePresence>
                {items.map(item => (
                  <motion.div 
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-6 border-b border-border/50 group"
                  >
                    {/* Product Info */}
                    <div className="md:col-span-6 flex items-center gap-6">
                      <Link href={`/product/${item.productId}`} className="w-24 h-24 flex-shrink-0 bg-card border border-border">
                        {item.productImage ? (
                          <img src={item.productImage} alt={item.productName} className="w-full h-full object-cover" />
                        ) : (
                          <ProductPlaceholder name={item.productName} />
                        )}
                      </Link>
                      <div className="flex flex-col gap-2">
                        <Link href={`/product/${item.productId}`} className="font-serif text-lg text-white hover:text-primary transition-colors">
                          {item.productName}
                        </Link>
                        <span className="font-mono text-sm text-muted-foreground">{formatPrice(item.price)}</span>
                      </div>
                    </div>

                    {/* Quantity Mobile/Desktop */}
                    <div className="md:col-span-3 flex items-center justify-between md:justify-center w-full md:w-auto mt-4 md:mt-0">
                      <span className="md:hidden font-mono text-xs uppercase text-muted-foreground">Quantity</span>
                      <div className="flex items-center border border-border h-10 w-28 bg-card">
                        <button 
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          disabled={updateItem.isPending}
                          className="flex-1 flex items-center justify-center text-muted-foreground hover:text-white disabled:opacity-50"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="font-mono text-white w-8 text-center text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                          disabled={updateItem.isPending}
                          className="flex-1 flex items-center justify-center text-muted-foreground hover:text-white disabled:opacity-50"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="md:col-span-2 flex items-center justify-between md:justify-end w-full md:w-auto mt-2 md:mt-0">
                      <span className="md:hidden font-mono text-xs uppercase text-muted-foreground">Total</span>
                      <span className="font-mono text-primary tracking-widest">{formatPrice(item.price * item.quantity)}</span>
                    </div>

                    {/* Remove */}
                    <div className="md:col-span-1 flex justify-end absolute top-6 right-0 md:static md:top-auto">
                      <button 
                        onClick={() => handleRemove(item.id)}
                        disabled={removeItem.isPending}
                        className="text-muted-foreground hover:text-destructive transition-colors p-2"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border p-8 sticky top-32">
                <h3 className="font-serif text-2xl text-white mb-6 uppercase tracking-widest border-b border-border pb-4">Order Summary</h3>
                
                <div className="space-y-4 mb-8 font-mono text-sm tracking-wide">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span className="text-white">{formatPrice(cart?.total || 0)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span className="text-white">Calculated at checkout</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Taxes</span>
                    <span className="text-white">Calculated at checkout</span>
                  </div>
                </div>

                <div className="border-t border-border pt-6 mb-8 flex justify-between items-center">
                  <span className="font-serif text-xl text-white uppercase tracking-widest">Total</span>
                  <span className="font-mono text-xl text-primary tracking-widest">{formatPrice(cart?.total || 0)}</span>
                </div>

                <Link href="/checkout">
                  <Button className="w-full h-14 bg-primary text-black rounded-none font-mono text-base tracking-widest uppercase hover:bg-white transition-all group hover-gold-glow flex items-center justify-center gap-2">
                    Secure Checkout <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                
                <div className="mt-6 flex items-center justify-center gap-4 text-muted-foreground">
                   {/* Visual trust badges could go here */}
                   <span className="font-mono text-[10px] uppercase tracking-widest text-center">Fully insured & trackable worldwide shipping</span>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}