import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  useGetCart, 
  useCreateOrder,
  getGetCartQueryKey
} from "@workspace/api-client-react";
import { getCartSessionId } from "@/lib/cart-utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";

const checkoutSchema = z.object({
  customerName: z.string().min(2, "Name is required"),
  customerEmail: z.string().email("Valid email required"),
  phone: z.string().optional(),
  shippingAddress: z.string().min(10, "Complete shipping address required"),
});

export function Checkout() {
  const [, setLocation] = useLocation();
  const sessionId = getCartSessionId();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: cart, isLoading: isCartLoading } = useGetCart({ sessionId }, {
    query: { enabled: !!sessionId, queryKey: getGetCartQueryKey({ sessionId }) }
  });

  const createOrder = useCreateOrder();

  const form = useForm<z.infer<typeof checkoutSchema>>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      phone: "",
      shippingAddress: "",
    },
  });

  const onSubmit = (data: z.infer<typeof checkoutSchema>) => {
    if (!cart || cart.items.length === 0) return;

    createOrder.mutate({
      data: {
        sessionId,
        ...data
      }
    }, {
      onSuccess: (order) => {
        // Generate new session ID so cart is empty for next visit
        localStorage.removeItem('tb_cart_session_id');
        setLocation(`/order/${order.id}`);
      },
      onError: () => {
        toast({
          title: "Order Failed",
          description: "There was an issue processing your order. Please try again.",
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

  if (isCartLoading) return <div className="min-h-screen bg-background flex items-center justify-center"><div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full"></div></div>;

  if (!cart || cart.items.length === 0) {
    setLocation("/cart");
    return null;
  }

  return (
    <div className="w-full bg-background min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-4xl text-white mb-12 uppercase tracking-wider text-center border-b border-border pb-8">
          Secure Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            <h2 className="font-serif text-2xl text-white mb-8 uppercase tracking-widest">Shipping Details</h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" className="bg-card border-border rounded-none h-12 focus-visible:ring-primary font-mono text-white" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="+1 (555) 000-0000" className="bg-card border-border rounded-none h-12 focus-visible:ring-primary font-mono text-white" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="customerEmail"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Email Address</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="john@example.com" className="bg-card border-border rounded-none h-12 focus-visible:ring-primary font-mono text-white" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="shippingAddress"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Complete Shipping Address</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Street, City, State, ZIP, Country" 
                          className="bg-card border-border rounded-none min-h-[120px] focus-visible:ring-primary font-mono text-white resize-none" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  disabled={createOrder.isPending}
                  className="w-full h-14 mt-8 bg-primary text-black rounded-none font-mono text-lg tracking-widest uppercase hover:bg-white transition-all hover-gold-glow"
                >
                  {createOrder.isPending ? "Processing..." : `Pay ${formatPrice(cart.total)}`}
                </Button>
                <div className="flex justify-center mt-4">
                  <span className="font-mono text-xs text-muted-foreground tracking-widest uppercase flex items-center gap-2">
                    🔒 256-bit encrypted checkout
                  </span>
                </div>
              </form>
            </Form>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-card border border-border p-8 sticky top-32">
              <h3 className="font-serif text-2xl text-white mb-6 uppercase tracking-widest border-b border-border pb-4">In Your Vault</h3>
              
              <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2">
                {cart.items.map(item => (
                  <div key={item.id} className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-background border border-border flex-shrink-0 relative">
                      <div className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-black rounded-full flex items-center justify-center font-mono text-[10px] font-bold z-10">
                        {item.quantity}
                      </div>
                      {item.productImage ? (
                        <img src={item.productImage} alt={item.productName} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-background" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-white truncate">{item.productName}</p>
                      <p className="font-mono text-xs text-muted-foreground">{formatPrice(item.price)} each</p>
                    </div>
                    <div className="font-mono text-primary">
                      {formatPrice(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-6 space-y-4 font-mono text-sm tracking-wide">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="text-white">{formatPrice(cart.total)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Insured Shipping</span>
                  <span className="text-primary uppercase tracking-widest text-xs">Complimentary</span>
                </div>
                <div className="border-t border-border pt-4 mt-4 flex justify-between items-center">
                  <span className="font-serif text-xl text-white uppercase tracking-widest">Total</span>
                  <span className="font-mono text-2xl text-primary tracking-widest">{formatPrice(cart.total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}