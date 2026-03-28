import { Download, Headphones, RefreshCw, Shield } from "lucide-react";
import { useEffect, useRef } from "react";

const values = [
  {
    icon: Shield,
    title: "Secure Payments",
    desc: "256-bit SSL encryption on every transaction.",
    color: "text-teal",
    bg: "bg-teal/10",
  },
  {
    icon: Download,
    title: "Instant Download",
    desc: "Access your files immediately after purchase.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    icon: RefreshCw,
    title: "Lifetime Updates",
    desc: "Buy once and get all future updates for free.",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Our team is here to help with any question.",
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
];

export function ValueProposition() {
  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section
      ref={sectionRef}
      className="py-12 px-4 sm:px-6 lg:px-8 border-y border-border"
      style={{
        background:
          "linear-gradient(180deg, transparent 0%, oklch(0.93 0.04 185 / 0.3) 50%, transparent 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
        {values.map((v, i) => (
          <div
            key={v.title}
            className={`fade-in-up stagger-${i + 1} flex flex-col sm:flex-row items-start sm:items-center gap-4`}
          >
            <div
              className={`w-10 h-10 rounded-xl ${v.bg} flex items-center justify-center shrink-0`}
            >
              <v.icon className={`w-5 h-5 ${v.color}`} />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">{v.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed hidden sm:block">
                {v.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
