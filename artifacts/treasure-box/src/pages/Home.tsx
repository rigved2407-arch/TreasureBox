import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  useListHeroSlides, 
  useGetFeaturedProducts, 
  useGetTrendingProducts, 
  useGetRandomProducts,
  useSubscribeNewsletter 
} from "@workspace/api-client-react";
import { ProductCard } from "@/components/shared/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { ChevronRight, ChevronLeft } from "lucide-react";
import wordmarkImg from "@assets/WhatsApp_Image_2026-05-25_at_14.37.36_1779703473813.jpeg";

export function Home() {
  const { data: slides = [] } = useListHeroSlides();
  const { data: featured = [] } = useGetFeaturedProducts();
  const { data: trending = [] } = useGetTrendingProducts();
  const { toast } = useToast();

  const subscribe = useSubscribeNewsletter();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    subscribe.mutate({ data: { email } }, {
      onSuccess: () => {
        toast({ title: "Subscribed!", description: "Welcome to the Treasure Box family." });
        setEmail("");
      },
      onError: () => {
        toast({ title: "Error", description: "Could not subscribe at this time.", variant: "destructive" });
      }
    });
  };

  // Hero Slider logic
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="w-full flex flex-col">
      {/* HERO SLIDESHOW */}
      <section className="relative w-full h-[80vh] md:h-[90vh] bg-black overflow-hidden flex items-center justify-center">
        {slides.length > 0 ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              <img 
                src={slides[currentSlide].imageUrl} 
                alt={slides[currentSlide].title}
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <img src={wordmarkImg} alt="Treasure Box" className="w-3/4 max-w-lg opacity-20 object-contain" />
          </div>
        )}

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          {slides.length > 0 && (
            <motion.div
              key={`text-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 uppercase tracking-wider">
                {slides[currentSlide].title}
              </h1>
              {slides[currentSlide].subtitle && (
                <p className="font-mono text-lg md:text-xl text-primary mb-8 tracking-[0.2em] uppercase">
                  {slides[currentSlide].subtitle}
                </p>
              )}
              {slides[currentSlide].ctaText && slides[currentSlide].ctaLink && (
                <Link href={slides[currentSlide].ctaLink || "/shop"}>
                  <Button size="lg" className="bg-primary text-primary-foreground rounded-none px-12 py-6 font-mono tracking-widest hover:bg-white hover:text-black transition-all duration-300">
                    {slides[currentSlide].ctaText}
                  </Button>
                </Link>
              )}
            </motion.div>
          )}
        </div>

        {/* Slide Indicators */}
        {slides.length > 1 && (
          <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3 z-20">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentSlide ? "bg-primary w-8" : "bg-white/30"}`}
              />
            ))}
          </div>
        )}
      </section>

      {/* ROTATING SHOWCASE */}
      <RandomShowcase />

      {/* TRENDING */}
      {trending.length > 0 && (
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center mb-16">
              <h2 className="font-serif text-3xl md:text-4xl text-white uppercase tracking-widest text-center">Trending Now</h2>
              <div className="w-24 h-1 bg-primary mt-6"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {trending.slice(0, 4).map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="mt-12 flex justify-center">
              <Link href="/shop">
                <Button variant="outline" className="rounded-none border-primary text-primary hover:bg-primary hover:text-black font-mono tracking-widest uppercase">
                  View All Pieces
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* NEWSLETTER */}
      <section className="py-24 bg-card border-y border-border relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary via-background to-background"></div>
        <div className="max-w-3xl mx-auto px-4 relative z-10 text-center">
          <h2 className="font-serif text-3xl md:text-5xl text-white mb-6 uppercase tracking-wider">Join The Vault</h2>
          <p className="font-mono text-muted-foreground mb-8 tracking-wide">
            Subscribe for exclusive drops, private viewing events, and inside access.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="bg-transparent border-border rounded-none focus-visible:ring-primary font-mono text-center sm:text-left h-12"
              required
            />
            <Button type="submit" disabled={subscribe.isPending} className="bg-primary text-black rounded-none hover:bg-white h-12 font-mono tracking-widest">
              {subscribe.isPending ? "SUBSCRIBING..." : "SUBSCRIBE"}
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}

function RandomShowcase() {
  const { data: random = [], refetch } = useGetRandomProducts({ limit: 3 });

  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
    }, 8000);
    return () => clearInterval(interval);
  }, [refetch]);

  if (!random.length) return null;

  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-border pb-8">
          <div>
            <h2 className="font-serif text-3xl text-white uppercase tracking-widest">The Collection</h2>
            <p className="font-mono text-primary mt-2 tracking-wide uppercase text-sm">Curated Excellence</p>
          </div>
        </div>
        
        <AnimatePresence mode="popLayout">
          <motion.div 
            key={random.map(r => r.id).join('-')}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {random.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
