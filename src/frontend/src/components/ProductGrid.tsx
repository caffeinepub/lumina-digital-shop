import { useEffect, useRef, useState } from "react";
import { products } from "../data/products";
import type { Product } from "../data/products";
import { ProductCard } from "./ProductCard";

const categories = [
  { id: "all", label: "All Products" },
  { id: "ebook", label: "Ebooks" },
  { id: "template", label: "Templates" },
  { id: "design", label: "Design" },
  { id: "business", label: "Business" },
];

interface ProductGridProps {
  onProductClick: (product: Product) => void;
}

export function ProductGrid({ onProductClick }: ProductGridProps) {
  const [activeCategory, setActiveCategory] = useState("all");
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
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filtered = products.filter((p) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "design")
      return (
        p.title.toLowerCase().includes("design") ||
        p.title.toLowerCase().includes("ui") ||
        p.title.toLowerCase().includes("portfolio")
      );
    if (activeCategory === "business")
      return (
        p.title.toLowerCase().includes("business") ||
        p.title.toLowerCase().includes("income") ||
        p.title.toLowerCase().includes("marketing")
      );
    return p.category === activeCategory;
  });

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8" id="shop">
      <div className="max-w-7xl mx-auto">
        <div className="fade-in-up mb-10">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-6 rounded-full bg-teal" />
            <span className="text-xs font-semibold text-teal uppercase tracking-widest">
              Browse All
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Our Full Collection
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Filter by category to find exactly what you need
          </p>
        </div>

        <div
          className="fade-in-up flex flex-wrap gap-2 mb-8"
          data-ocid="products.tab"
        >
          {categories.map((cat) => (
            <button
              type="button"
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 border ${
                activeCategory === cat.id
                  ? "bg-teal text-primary-foreground border-teal teal-glow-sm"
                  : "bg-transparent text-muted-foreground border-border hover:border-teal/20 hover:text-foreground hover:bg-secondary"
              }`}
              data-ocid="products.toggle"
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((product, i) => (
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
