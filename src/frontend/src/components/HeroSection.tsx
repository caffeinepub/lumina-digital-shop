import { ArrowRight, Package, Sparkles, Star, Users } from "lucide-react";
import { useEffect, useRef } from "react";
import { products } from "../data/products";
import type { Product } from "../data/products";

interface HeroSectionProps {
  onProductClick: (product: Product) => void;
}

export function HeroSection({ onProductClick }: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const items = el.querySelectorAll(".fade-in-up");
    items.forEach((child, i) => {
      setTimeout(() => child.classList.add("visible"), 200 + i * 120);
    });
  }, []);

  const featured = products.slice(0, 3);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full orb-pulse"
          style={{
            background:
              "radial-gradient(circle, oklch(0.55 0.15 185 / 0.1) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full orb-pulse"
          style={{
            background:
              "radial-gradient(circle, oklch(0.75 0.12 80 / 0.07) 0%, transparent 70%)",
            filter: "blur(60px)",
            animationDelay: "3s",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.12 0.03 240 / 0.5) 1px, transparent 1px), linear-gradient(90deg, oklch(0.12 0.03 240 / 0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        <div className="space-y-8">
          <div className="fade-in-up stagger-1 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-teal/30 bg-teal/10 text-teal text-xs font-semibold tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            Premium Digital Products
          </div>

          <div className="fade-in-up stagger-2">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-foreground">
              Premium Digital
              <br />
              <span className="shimmer-text">Tools for</span>
              <br />
              <span>Creatives</span>
            </h1>
          </div>

          <p className="fade-in-up stagger-3 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-md">
            Ebooks, templates, and digital resources crafted to help you build,
            design, and grow — faster than ever before.
          </p>

          <div className="fade-in-up stagger-4 flex flex-wrap gap-4">
            <button
              type="button"
              className="group flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal text-primary-foreground font-bold text-sm transition-all duration-200 hover:bg-teal-light teal-glow active:scale-[0.98]"
              data-ocid="hero.primary_button"
            >
              Browse Products
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl border border-border text-foreground font-semibold text-sm transition-all duration-200 hover:bg-secondary hover:border-border"
              data-ocid="hero.secondary_button"
            >
              View Bundles
            </button>
          </div>

          <div className="fade-in-up stagger-5 flex flex-wrap gap-6 pt-2">
            {[
              { Icon: Users, label: "12,400+", sub: "Happy customers" },
              { Icon: Package, label: "200+", sub: "Digital products" },
              { Icon: Star, label: "4.9/5.0", sub: "Average rating" },
            ].map(({ Icon, label, sub }) => (
              <div key={sub} className="flex items-center gap-2 text-sm">
                <div className="w-8 h-8 rounded-lg bg-teal/10 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-teal" />
                </div>
                <div>
                  <div className="font-bold text-foreground">{label}</div>
                  <div className="text-xs text-muted-foreground">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="fade-in-up stagger-3 relative flex justify-center items-center h-[420px] lg:h-[520px]">
          {featured.map((product, i) => (
            <button
              type="button"
              key={product.id}
              onClick={() => onProductClick(product)}
              className={`absolute cursor-pointer group gradient-border rounded-2xl overflow-hidden shadow-[0_8px_40px_oklch(0_0_0/0.15)] transition-transform duration-300 hover:scale-105 ${
                i === 0
                  ? "w-56 h-72 top-8 left-8 rotate-[-3deg] animate-float z-30"
                  : i === 1
                    ? "w-52 h-64 top-24 right-4 rotate-[4deg] animate-float-delayed z-20"
                    : "w-44 h-56 bottom-8 left-4 rotate-[-1deg] animate-float-slow z-10"
              }`}
              aria-label={product.title}
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.1_0.03_240/0.75)] via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-xs font-bold text-white leading-tight">
                  {product.title}
                </p>
                <p className="text-teal text-xs font-bold mt-0.5">
                  ${product.price}
                </p>
              </div>
              {product.badge && (
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-teal text-primary-foreground text-[10px] font-bold">
                  {product.badge}
                </div>
              )}
            </button>
          ))}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle, oklch(0.55 0.15 185 / 0.1) 0%, transparent 65%)",
              filter: "blur(30px)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
