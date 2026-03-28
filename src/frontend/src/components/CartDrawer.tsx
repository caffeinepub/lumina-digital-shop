import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "../context/CartContext";

export function CartDrawer() {
  const { items, removeFromCart, updateQuantity, subtotal, isOpen, setIsOpen } =
    useCart();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, setIsOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[90]" data-ocid="cart.modal">
      <div
        className="absolute inset-0 bg-[oklch(0_0_0/0.4)] backdrop-blur-sm fade-in-overlay"
        role="presentation"
        onKeyDown={() => {}}
        onClick={() => setIsOpen(false)}
      />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-card border-l border-border flex flex-col slide-in-right shadow-[0_0_40px_oklch(0_0_0/0.12)]">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-teal" />
            <h2 className="font-bold text-foreground text-lg">Your Cart</h2>
            {items.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-teal/15 text-teal text-xs font-bold">
                {items.length}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
            aria-label="Close cart"
            data-ocid="cart.close_button"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center h-full gap-4 text-center"
              data-ocid="cart.empty_state"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center">
                <ShoppingBag className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-foreground font-semibold">
                Your cart is empty
              </p>
              <p className="text-sm text-muted-foreground">
                Add some products to get started
              </p>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-5 py-2.5 rounded-xl bg-teal/10 border border-teal/20 text-teal text-sm font-semibold hover:bg-teal hover:text-primary-foreground transition-all"
                data-ocid="cart.secondary_button"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item, index) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-4 rounded-xl bg-secondary border border-border"
                  data-ocid={`cart.item.${index + 1}`}
                >
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-16 h-16 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-foreground line-clamp-2 leading-snug">
                      {item.product.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {item.product.fileFormat}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1 rounded-lg border border-border overflow-hidden">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                          aria-label="Decrease"
                          data-ocid="cart.secondary_button"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                          aria-label="Increase"
                          data-ocid="cart.button"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-extrabold text-foreground">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.product.id)}
                    className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all self-start mt-1"
                    aria-label="Remove"
                    data-ocid="cart.delete_button"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-border space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Subtotal</span>
              <span className="text-xl font-extrabold text-foreground">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              Taxes and discounts calculated at checkout
            </p>
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-teal text-primary-foreground font-bold teal-glow hover:bg-teal-light transition-all duration-200 active:scale-[0.98]"
              data-ocid="cart.primary_button"
            >
              Checkout — ${subtotal.toFixed(2)}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
