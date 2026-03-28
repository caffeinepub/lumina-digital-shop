import { Menu, Search, ShoppingCart, User, X, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

interface NavbarProps {
  onSearchOpen: () => void;
}

const navLinks = [
  "Shop",
  "Ebooks",
  "Templates",
  "Resources",
  "Blog",
  "Contact",
];

export function Navbar({ onSearchOpen }: NavbarProps) {
  const { totalItems, setIsOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border shadow-[0_4px_24px_oklch(0_0_0/0.08)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal to-teal-light flex items-center justify-center shadow-glow-sm">
            <Zap className="w-4 h-4 text-white" fill="white" />
          </div>
          <span className="text-base font-bold tracking-tight text-foreground">
            LUMINA<span className="text-teal ml-0.5">DIGITAL</span>
          </span>
        </div>

        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link}>
              <button
                type="button"
                className="px-3.5 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary"
                data-ocid="nav.link"
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onSearchOpen}
            className="p-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            aria-label="Search"
            data-ocid="nav.search_input"
          >
            <Search className="w-5 h-5" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            className="hidden sm:flex p-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            aria-label="Account"
            data-ocid="nav.button"
          >
            <User className="w-5 h-5" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="relative p-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            aria-label="Cart"
            data-ocid="cart.open_modal_button"
          >
            <ShoppingCart className="w-5 h-5" strokeWidth={1.8} />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 text-[10px] font-bold bg-teal text-primary-foreground rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors ml-1"
            aria-label="Menu"
            data-ocid="nav.toggle"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <ul className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link}>
                <button
                  type="button"
                  className="w-full text-left px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
