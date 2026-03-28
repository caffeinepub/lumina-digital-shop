import { Sparkles, X } from "lucide-react";
import { useState } from "react";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div
      className="relative w-full border-b border-border"
      style={{
        minHeight: 36,
        background:
          "linear-gradient(90deg, oklch(0.93 0.06 185), oklch(0.55 0.15 185 / 0.12) 50%, oklch(0.93 0.06 185))",
      }}
    >
      <div className="flex items-center justify-center gap-2 px-10 py-2 text-center">
        <Sparkles className="w-3.5 h-3.5 text-teal shrink-0" />
        <p className="text-xs font-medium text-muted-foreground">
          <span className="text-teal font-semibold">Limited Time:</span> Get 20%
          off your first order — use code{" "}
          <span className="font-bold text-foreground bg-secondary px-1.5 py-0.5 rounded text-[11px] tracking-wide">
            LUMINA20
          </span>{" "}
          at checkout
        </p>
      </div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1"
        aria-label="Dismiss announcement"
        data-ocid="announcement.close_button"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
