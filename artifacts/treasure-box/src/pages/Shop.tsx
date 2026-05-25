import { useState, useMemo } from "react";
import { Link, useParams, useLocation } from "wouter";
import { 
  useListProducts,
  useListCategories 
} from "@workspace/api-client-react";
import { ProductCard } from "@/components/shared/ProductCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Search, Filter, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Shop() {
  const params = useParams();
  const slug = params.slug;
  const [location, setLocation] = useLocation();

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [showFilters, setShowFilters] = useState(false);

  const { data: categories = [] } = useListCategories();
  
  // Custom debounce
  useMemo(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(timer);
  }, [search]);

  const { data: products = [], isLoading } = useListProducts({
    category: slug,
    search: debouncedSearch || undefined,
  });

  const filteredProducts = useMemo(() => {
    return products.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
  }, [products, priceRange]);

  const currentCategory = slug ? categories.find(c => c.slug === slug) : null;

  return (
    <div className="w-full flex flex-col bg-background min-h-screen pt-12 pb-24">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-12">
        <h1 className="font-serif text-4xl md:text-6xl text-white uppercase tracking-wider text-center mb-6">
          {currentCategory ? currentCategory.name : "Shop All"}
        </h1>
        {currentCategory?.description && (
          <p className="text-center text-muted-foreground font-mono max-w-2xl mx-auto tracking-wide">
            {currentCategory.description}
          </p>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col lg:flex-row gap-12">
        
        {/* Mobile Filter Toggle */}
        <div className="lg:hidden flex items-center justify-between mb-4 border-b border-border pb-4">
          <Button 
            variant="outline" 
            className="rounded-none border-border font-mono tracking-widest"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="mr-2 h-4 w-4" /> FILTERS
          </Button>
          <span className="font-mono text-sm text-muted-foreground">{filteredProducts.length} PIECES</span>
        </div>

        {/* Filters Sidebar */}
        <AnimatePresence>
          {(showFilters || (typeof window !== 'undefined' && window.innerWidth >= 1024)) && (
            <motion.aside 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:w-64 flex-shrink-0 flex flex-col gap-10 overflow-hidden lg:overflow-visible"
            >
              {/* Search */}
              <div>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="SEARCH PIECES..."
                    className="pl-10 bg-transparent border-border rounded-none font-mono focus-visible:ring-primary"
                  />
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-serif text-xl text-white mb-6 uppercase tracking-widest border-b border-border pb-2">Categories</h3>
                <ul className="space-y-3 font-mono text-sm tracking-wide">
                  <li>
                    <button 
                      onClick={() => setLocation("/shop")}
                      className={`uppercase transition-colors ${!slug ? "text-primary" : "text-muted-foreground hover:text-white"}`}
                    >
                      All Pieces
                    </button>
                  </li>
                  {categories.map(c => (
                    <li key={c.id}>
                      <button 
                        onClick={() => setLocation(`/category/${c.slug}`)}
                        className={`uppercase transition-colors flex items-center justify-between w-full ${slug === c.slug ? "text-primary" : "text-muted-foreground hover:text-white"}`}
                      >
                        <span>{c.name}</span>
                        {c.productCount !== undefined && <span className="text-xs opacity-50">[{c.productCount}]</span>}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price Filter */}
              <div>
                <h3 className="font-serif text-xl text-white mb-6 uppercase tracking-widest border-b border-border pb-2">Price Range</h3>
                <Slider 
                  defaultValue={[0, 100000]} 
                  max={100000} 
                  step={100}
                  value={priceRange}
                  onValueChange={setPriceRange}
                  className="mb-6"
                />
                <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1] === 100000 ? "100k+" : priceRange[1]}</span>
                </div>
              </div>

            </motion.aside>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="hidden lg:flex justify-between items-center mb-8 border-b border-border pb-4">
            <span className="font-mono text-sm text-muted-foreground tracking-widest uppercase">{filteredProducts.length} PIECES</span>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} className="animate-pulse flex flex-col gap-4">
                  <div className="w-full aspect-square bg-card border border-border" />
                  <div className="h-6 bg-card w-2/3" />
                  <div className="h-4 bg-card w-1/3" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-24 flex flex-col items-center justify-center text-center bg-card border border-border">
              <h3 className="font-serif text-2xl text-white mb-4">No Pieces Found</h3>
              <p className="font-mono text-muted-foreground mb-8">Try adjusting your filters or search term.</p>
              <Button 
                onClick={() => {
                  setSearch("");
                  setPriceRange([0, 100000]);
                  if (slug) setLocation("/shop");
                }}
                className="bg-primary text-black rounded-none font-mono uppercase tracking-widest"
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}