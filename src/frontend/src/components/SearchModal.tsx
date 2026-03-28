import { ArrowRight, BookOpen, Layout, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { products } from "../data/products";
import type { Product } from "../data/products";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProductClick: (product: Product) => void;
}

export function SearchModal({
  isOpen,
  onClose,
  onProductClick,
}: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 50);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(timer);
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const results = query.trim()
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()),
      )
    : products.slice(0, 6);

  return (
    <div
      className="fixed inset-0 z-[110] flex items-start justify-center pt-16 sm:pt-24 px-4"
      data-ocid="search.modal"
    >
      <div
        className="absolute inset-0 bg-[oklch(0_0_0/0.4)] backdrop-blur-sm fade-in-overlay"
        role="presentation"
        onKeyDown={() => {}}
        onClick={onClose}
      />
      <div className="relative w-full max-w-xl bg-card rounded-2xl border border-border shadow-[0_32px_80px_oklch(0_0_0/0.15)] slide-down overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
          <Search className="w-5 h-5 text-muted-foreground shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-sm outline-none"
            data-ocid="search.search_input"
          />
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="search.close_button"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="max-h-96 overflow-y-auto py-2">
          {results.length === 0 ? (
            <div
              className="px-5 py-8 text-center text-muted-foreground text-sm"
              data-ocid="search.empty_state"
            >
              No products found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            <div>
              {!query.trim() && (
                <p className="px-5 py-2 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                  Popular Products
                </p>
              )}
              {results.map((product, i) => (
                <button
                  type="button"
                  key={product.id}
                  onClick={() => {
                    onProductClick(product);
                    onClose();
                  }}
                  className="w-full flex items-center gap-4 px-5 py-3 hover:bg-secondary transition-colors group text-left"
                  data-ocid={`search.item.${i + 1}`}
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-10 h-10 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground group-hover:text-teal transition-colors truncate">
                      {product.title}
                    </p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      {product.category === "ebook" ? (
                        <BookOpen className="w-3 h-3 text-muted-foreground" />
                      ) : (
                        <Layout className="w-3 h-3 text-muted-foreground" />
                      )}
                      <span className="text-xs text-muted-foreground capitalize">
                        {product.category}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-teal">
                      ${product.price}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
