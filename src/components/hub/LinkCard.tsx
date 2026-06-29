import { motion } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";
import type { LinkItem } from "@/data/links";

export function LinkCard({ item, index }: { item: LinkItem; index: number }) {
  const Icon = item.icon;

  return (
    <motion.a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-hover
      aria-label={`Open ${item.name} in a new tab`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: 0.1 + index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      className="group relative block overflow-hidden rounded-3xl"
    >
      {/* gradient border */}
      <div
        className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${item.gradient} opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
      />

      {/* inner glass */}
      <div className="relative m-[1.5px] rounded-3xl bg-black/60 p-5 backdrop-blur-xl sm:p-6">
        <div className="flex items-center gap-4">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl text-white shadow-lg sm:h-14 sm:w-14"
            style={{
              background: `linear-gradient(135deg, ${item.accent}55, transparent)`,
              boxShadow: `0 8px 30px ${item.accent}40, inset 0 1px 0 #ffffff15`,
            }}
          >
            <Icon />
          </div>

          <div className="min-w-0 flex-1">
            <div className="font-display text-base font-medium tracking-tight text-white/95 sm:text-lg">
              {item.name}
            </div>
            <div className="truncate text-xs text-white/50 sm:text-sm">
              {item.handle}
            </div>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/80 ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-white/15 group-hover:text-white">
            <span className="inline-flex transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]">
              <HiArrowUpRight />
            </span>
          </div>
        </div>
      </div>
    </motion.a>
  );
}