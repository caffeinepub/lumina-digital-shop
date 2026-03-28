import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";
import { products } from "../data/products";
import type { Product } from "../data/products";
import { ProductCard } from "./ProductCard";

interface NewArrivalsProps {
  onProductClick: (product: Product) => void;
}

export function NewArrivals({ onProductClick }: NewArrivalsProps) {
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
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const newProducts = products.filter(
    (p) => p.badge === "New" || p.badge === "Hot",
  );

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="fade-in-up flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded bg-purple-500/15 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <span className="text-xs font-semibold text-purple-400 uppercase tracking-widest">
                Fresh In
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              New Arrivals
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              The latest additions to our premium collection
            </p>
          </div>
          <button
            type="button"
            className="shrink-0 flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="arrivals.link"
          >
            See all new <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {newProducts.map((product, i) => (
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
