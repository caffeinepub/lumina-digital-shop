import { BookOpen, Eye, Layout, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";
import type { Product } from "../data/products";
import { StarRating } from "./StarRating";

interface ProductCardProps {
  product: Product;
  onView: (product: Product) => void;
  index?: number;
}

const badgeColors: Record<string, string> = {
  Bestseller: "bg-teal/15 text-teal border-teal/30",
  Hot: "bg-orange-500/15 text-orange-600 border-orange-500/30",
  New: "bg-purple-500/15 text-purple-600 border-purple-500/30",
};

export function ProductCard({ product, onView, index = 0 }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div
      className={`fade-in-up stagger-${Math.min(index + 1, 6)} group relative flex flex-col bg-card rounded-2xl overflow-hidden border border-border card-hover shadow-sm`}
      data-ocid={`products.item.${index + 1}`}
    >
      <div className="relative thumbnail-zoom aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[oklch(0.1_0.03_240/0.5)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onView(product)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/90 backdrop-blur-sm text-foreground text-xs font-semibold hover:bg-white transition-colors border border-white/50"
            data-ocid="products.button"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </button>
        </div>
        {product.badge && (
          <div
            className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${badgeColors[product.badge]}`}
          >
            {product.badge}
          </div>
        )}
        <div className="absolute top-3 right-3 w-7 h-7 rounded-lg bg-white/80 backdrop-blur-sm flex items-center justify-center">
          {product.category === "ebook" ? (
            <BookOpen className="w-3.5 h-3.5 text-teal" />
          ) : (
            <Layout className="w-3.5 h-3.5 text-teal" />
          )}
        </div>
      </div>

      <div className="flex flex-col flex-1 p-4 gap-3">
        <div className="flex-1">
          <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
            {product.category === "ebook" ? "Ebook" : "Template"}
          </p>
          <h3 className="text-sm font-bold text-foreground leading-snug line-clamp-2 group-hover:text-teal transition-colors">
            {product.title}
          </h3>
          <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="flex items-center gap-1">
          <StarRating rating={product.rating} size={11} />
          <span className="text-[11px] text-muted-foreground">
            ({product.reviewCount.toLocaleString()})
          </span>
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-border">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-extrabold text-foreground">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal/10 border border-teal/30 text-teal text-xs font-bold transition-all duration-200 hover:bg-teal hover:text-primary-foreground active:scale-[0.97]"
            data-ocid="products.primary_button"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
