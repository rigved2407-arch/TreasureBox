import { useParams, Link } from "wouter";
import { 
  useGetOrder,
  getGetOrderQueryKey
} from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Package, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function OrderConfirmation() {
  const { id } = useParams();
  const orderId = parseInt(id || "0", 10);

  const { data: order, isLoading } = useGetOrder(orderId, {
    query: { enabled: !!orderId, queryKey: getGetOrderQueryKey(orderId) }
  });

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

  if (!order) {
    return <div className="min-h-screen flex items-center justify-center bg-background text-white font-serif text-2xl">Order not found.</div>;
  }

  return (
    <div className="w-full bg-background min-h-screen pt-24 pb-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="flex justify-center mb-8"
        >
          <div className="w-24 h-24 rounded-full bg-primary/10 border border-primary flex items-center justify-center relative">
             <div className="absolute inset-0 rounded-full gold-glow opacity-50"></div>
             <CheckCircle2 size={48} className="text-primary relative z-10" />
          </div>
        </motion.div>

        <h1 className="font-serif text-4xl md:text-5xl text-white mb-4 uppercase tracking-wider">
          Secured & Confirmed
        </h1>
        <p className="font-mono text-muted-foreground mb-12 tracking-wide text-lg">
          Order <span className="text-white">#{order.id.toString().padStart(6, '0')}</span> has been received.
        </p>

        <div className="bg-card border border-border p-8 text-left mb-12">
          <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
            <Package className="text-primary" />
            <h2 className="font-serif text-xl text-white uppercase tracking-widest">Order Details</h2>
          </div>

          <div className="space-y-6">
            {order.items.map(item => (
              <div key={item.id} className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm text-muted-foreground">{item.quantity}x</span>
                  <span className="font-serif text-white">{item.productName}</span>
                </div>
                <span className="font-mono text-primary">{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-border flex justify-between items-center">
            <span className="font-serif text-lg text-white uppercase tracking-widest">Total Paid</span>
            <span className="font-mono text-2xl text-primary tracking-widest">{formatPrice(order.total)}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 text-left">
          <div className="bg-card border border-border p-6">
            <h3 className="font-serif text-lg text-white mb-4 uppercase tracking-widest border-b border-border pb-2">Shipping To</h3>
            <p className="font-mono text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
              {order.customerName}
              {"\n"}{order.shippingAddress}
            </p>
          </div>
          <div className="bg-card border border-border p-6">
            <h3 className="font-serif text-lg text-white mb-4 uppercase tracking-widest border-b border-border pb-2">Status</h3>
            <div className="inline-block bg-primary text-black font-mono text-xs uppercase tracking-widest px-3 py-1 mt-2">
              {order.status}
            </div>
            <p className="font-mono text-xs text-muted-foreground mt-4">
              We will send tracking details to <span className="text-white">{order.customerEmail}</span> once your pieces ship.
            </p>
          </div>
        </div>

        <Link href="/shop">
          <Button variant="outline" className="h-14 border-primary text-primary hover:bg-primary hover:text-black rounded-none font-mono text-sm tracking-widest uppercase px-12">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </div>
  );
}