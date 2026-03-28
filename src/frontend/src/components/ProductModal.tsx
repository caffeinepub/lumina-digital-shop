import {
  BookOpen,
  CheckCircle2,
  FileText,
  Package,
  ShoppingCart,
  X,
} from "lucide-react";
import { useEffect } from "react";
import { useCart } from "../context/CartContext";
import type { Product } from "../data/products";
import { products } from "../data/products";
import { StarRating } from "./StarRating";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onProductClick: (product: Product) => void;
}

export function ProductModal({
  product,
  onClose,
  onProductClick,
}: ProductModalProps) {
  const { addToCart } = useCart();

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  if (!product) return null;

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      data-ocid="product.modal"
    >
      <div
        className="absolute inset-0 bg-[oklch(0_0_0/0.5)] backdrop-blur-sm fade-in-overlay"
        role="presentation"
        onKeyDown={() => {}}
        onClick={onClose}
      />
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-card rounded-2xl border border-border shadow-[0_32px_80px_oklch(0_0_0/0.2)] modal-enter">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
          aria-label="Close"
          data-ocid="product.close_button"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          <div className="relative aspect-square md:aspect-auto md:h-full min-h-[280px] overflow-hidden rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.1_0.03_240/0.7)] via-transparent to-transparent md:bg-gradient-to-r" />
            {product.badge && (
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-teal text-primary-foreground text-xs font-bold">
                {product.badge}
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8 flex flex-col gap-5">
            <div>
              <p className="text-xs font-semibold text-teal uppercase tracking-widest mb-2">
                {product.category === "ebook"
                  ? "Digital Ebook"
                  : "Digital Template"}
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-foreground leading-snug">
                {product.title}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <StarRating rating={product.rating} size={14} />
              <span className="text-xs text-muted-foreground">
                ({product.reviewCount.toLocaleString()} reviews)
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {product.longDescription}
            </p>
            <div className="space-y-2">
              <p className="text-xs font-bold text-foreground uppercase tracking-wider">
                What&apos;s Included
              </p>
              {product.features.map((f) => (
                <div key={f} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal shrink-0" />
                  <span className="text-sm text-muted-foreground">{f}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-secondary border border-border">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-teal" />
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                    Format
                  </p>
                  <p className="text-xs font-semibold text-foreground">
                    {product.fileFormat}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {product.category === "ebook" ? (
                  <BookOpen className="w-4 h-4 text-teal" />
                ) : (
                  <Package className="w-4 h-4 text-teal" />
                )}
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                    {product.category === "ebook" ? "Pages" : "Items"}
                  </p>
                  <p className="text-xs font-semibold text-foreground">
                    {product.pageCount}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-foreground">
                    ${product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      ${product.originalPrice}
                    </span>
                  )}
                </div>
                {product.originalPrice && (
                  <p className="text-xs text-teal font-semibold">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  addToCart(product);
                  onClose();
                }}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal text-primary-foreground font-bold text-sm teal-glow hover:bg-teal-light transition-all duration-200 active:scale-[0.98]"
                data-ocid="product.primary_button"
              >
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="p-6 sm:p-8 border-t border-border">
            <h3 className="text-sm font-bold text-foreground mb-4">
              You Might Also Like
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((p) => (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => onProductClick(p)}
                  className="group flex items-center gap-3 p-3 rounded-xl bg-secondary border border-border hover:border-teal/20 hover:bg-teal/5 transition-all text-left"
                  data-ocid="product.button"
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-12 h-12 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-foreground line-clamp-2 leading-snug group-hover:text-teal transition-colors">
                      {p.title}
                    </p>
                    <p className="text-xs text-teal font-bold mt-0.5">
                      ${p.price}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
