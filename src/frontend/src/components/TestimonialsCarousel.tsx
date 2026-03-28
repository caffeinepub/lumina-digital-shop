import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { testimonials } from "../data/products";
import { StarRating } from "./StarRating";

export function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = useCallback(
    () => setCurrent((c) => (c + 1) % testimonials.length),
    [],
  );
  const prev = useCallback(
    () =>
      setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length),
    [],
  );

  const resetInterval = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(next, 5000);
  }, [next]);

  useEffect(() => {
    resetInterval();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [resetInterval]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.querySelectorAll(".fade-in-up").forEach((child, i) =>
            setTimeout(() => child.classList.add("visible"), i * 100),
          );
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const t = testimonials[current];

  return (
    <section
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.97 0.008 240) 0%, oklch(0.94 0.015 185) 50%, oklch(0.97 0.008 240) 100%)",
      }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.55 0.15 185 / 0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-4xl mx-auto relative">
        <div className="fade-in-up text-center mb-12">
          <span className="text-xs font-semibold text-teal uppercase tracking-widest">
            What People Say
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground mt-2">
            Loved by Thousands
          </h2>
        </div>

        <div className="fade-in-up relative">
          <div
            key={current}
            className="gradient-border rounded-2xl p-8 sm:p-10 bg-card modal-enter shadow-sm"
          >
            <Quote className="w-10 h-10 text-teal/30 mb-6" />
            <p className="text-lg sm:text-xl text-foreground font-medium leading-relaxed mb-8">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="flex items-center gap-4">
              <img
                src={t.avatar}
                alt={t.name}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-teal/30"
              />
              <div>
                <p className="font-bold text-foreground text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
                <div className="mt-1">
                  <StarRating rating={t.rating} size={12} />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-8">
            <button
              type="button"
              onClick={() => {
                prev();
                resetInterval();
              }}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-teal/30 hover:bg-secondary transition-all"
              aria-label="Previous"
              data-ocid="testimonials.secondary_button"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((t2, i) => (
                <button
                  type="button"
                  key={t2.id}
                  onClick={() => {
                    setCurrent(i);
                    resetInterval();
                  }}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? "w-6 h-2 bg-teal"
                      : "w-2 h-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                  data-ocid="testimonials.toggle"
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                next();
                resetInterval();
              }}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-teal/30 hover:bg-secondary transition-all"
              aria-label="Next"
              data-ocid="testimonials.button"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
