import { ArrowRight, Zap } from "lucide-react";
import { useEffect, useRef } from "react";
import { products } from "../data/products";
import type { Product } from "../data/products";
import { ProductCard } from "./ProductCard";

interface FeaturedProductsProps {
  onProductClick: (product: Product) => void;
}

export function FeaturedProducts({ onProductClick }: FeaturedProductsProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.querySelectorAll(".fade-in-up").forEach((child, i) =>
            setTimeout(() => child.classList.add("visible"), i * 80),
          );
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const featured = products.filter((p) => p.badge === "Bestseller");

  return (
    <section
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8"
      id="featured"
    >
      <div className="max-w-7xl mx-auto">
        <div className="fade-in-up flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded bg-teal/15 flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-teal" fill="currentColor" />
              </div>
              <span className="text-xs font-semibold text-teal uppercase tracking-widest">
                Top Picks
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              Featured Products
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Our most popular resources loved by thousands of creators
            </p>
          </div>
          <button
            type="button"
            className="shrink-0 flex items-center gap-2 text-sm font-semibold text-teal hover:text-teal-light transition-colors"
            data-ocid="featured.link"
          >
            View all <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              onView={onProductClick}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
