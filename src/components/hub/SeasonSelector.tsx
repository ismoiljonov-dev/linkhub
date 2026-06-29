import { motion } from "framer-motion";
import { seasons, type SeasonKey } from "@/data/seasons";

export function SeasonSelector({
  value,
  onChange,
}: {
  value: SeasonKey;
  onChange: (k: SeasonKey) => void;
}) {
  const order: SeasonKey[] = ["spring", "summer", "autumn", "winter"];
  return (
    <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] p-2 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.4)]">
        {order.map((k) => {
          const s = seasons[k];
          const active = value === k;
          return (
            <button
              key={k}
              onClick={() => onChange(k)}
              data-cursor-hover
              aria-label={`Switch to ${s.label}`}
              aria-pressed={active}
              className="relative flex h-11 w-11 items-center justify-center rounded-full text-lg transition-transform duration-300 hover:scale-110 sm:h-12 sm:w-12"
            >
              {active && (
                <motion.span
                  layoutId="season-active"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: `radial-gradient(circle, ${s.ring}55, transparent 70%)`,
                    boxShadow: `0 0 24px ${s.ring}88, inset 0 0 0 1.5px ${s.ring}`,
                  }}
                  transition={{ type: "spring", stiffness: 250, damping: 25 }}
                />
              )}
              {active && (
                <motion.span
                  className="absolute inset-0 rounded-full"
                  style={{ boxShadow: `0 0 0 0 ${s.ring}55` }}
                  animate={{ boxShadow: [`0 0 0 0 ${s.ring}55`, `0 0 0 14px ${s.ring}00`] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                />
              )}
              <span className="relative">{s.emoji}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}