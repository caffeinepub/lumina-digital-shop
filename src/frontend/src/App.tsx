import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import { AnnouncementBar } from "./components/AnnouncementBar";
import { CartDrawer } from "./components/CartDrawer";
import { FeaturedProducts } from "./components/FeaturedProducts";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { NewArrivals } from "./components/NewArrivals";
import { NewsletterSection } from "./components/NewsletterSection";
import { ProductGrid } from "./components/ProductGrid";
import { ProductModal } from "./components/ProductModal";
import { SearchModal } from "./components/SearchModal";
import { TestimonialsCarousel } from "./components/TestimonialsCarousel";
import { ValueProposition } from "./components/ValueProposition";
import { CartProvider } from "./context/CartContext";
import type { Product } from "./data/products";

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <CartProvider>
      <div className="min-h-screen bg-background text-foreground">
        <AnnouncementBar />
        <Navbar onSearchOpen={() => setSearchOpen(true)} />
        <main>
          <HeroSection onProductClick={setSelectedProduct} />
          <ValueProposition />
          <FeaturedProducts onProductClick={setSelectedProduct} />
          <ProductGrid onProductClick={setSelectedProduct} />
          <TestimonialsCarousel />
          <NewArrivals onProductClick={setSelectedProduct} />
          <NewsletterSection />
        </main>
        <Footer />
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onProductClick={setSelectedProduct}
        />
        <CartDrawer />
        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onProductClick={(p) => {
            setSelectedProduct(p);
            setSearchOpen(false);
          }}
        />
        <Toaster position="bottom-right" theme="light" />
      </div>
    </CartProvider>
  );
}
