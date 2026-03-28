import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          el.querySelectorAll(".fade-in-up").forEach((child, i) =>
            setTimeout(() => child.classList.add("visible"), i * 120),
          );
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    toast.success("You're on the list! Welcome to Lumina Digital.");
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, oklch(0.55 0.15 185 / 0.06) 0%, transparent 65%)",
        }}
      />
      <div className="max-w-2xl mx-auto text-center relative">
        <div className="fade-in-up inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-teal/20 bg-teal/10 text-teal text-xs font-semibold mb-6">
          <Mail className="w-3.5 h-3.5" />
          Weekly Drops
        </div>
        <h2 className="fade-in-up text-2xl sm:text-3xl font-extrabold text-foreground mb-4">
          Stay Ahead of the Curve
        </h2>
        <p className="fade-in-up text-muted-foreground mb-8 leading-relaxed">
          Get notified when we drop new products, share exclusive discounts, and
          send curated resources to help you grow. No spam — ever.
        </p>
        {submitted ? (
          <div className="fade-in-up flex items-center justify-center gap-3 p-5 rounded-2xl bg-teal/10 border border-teal/20">
            <CheckCircle2 className="w-6 h-6 text-teal" />
            <span className="text-foreground font-semibold">
              You&apos;re subscribed! Check your inbox.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="fade-in-up flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-card border border-border text-foreground placeholder:text-muted-foreground text-sm outline-none focus:border-teal/40 focus:ring-1 focus:ring-teal/30 transition-all"
                data-ocid="newsletter.input"
              />
            </div>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-teal text-primary-foreground font-bold text-sm transition-all duration-200 hover:bg-teal-light teal-glow active:scale-[0.98] shrink-0"
              data-ocid="newsletter.submit_button"
            >
              Subscribe <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
        <p className="fade-in-up text-xs text-muted-foreground mt-4">
          Join 12,400+ creators. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
