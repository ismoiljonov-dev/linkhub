import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";
import { useRef } from "react";
import type { LinkItem } from "@/data/links";

export function LinkCard({ item, index }: { item: LinkItem; index: number }) {
  const Icon = item.icon;
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-50, 50], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-50, 50], [-8, 8]), { stiffness: 200, damping: 20 });
  const tx = useSpring(mx, { stiffness: 200, damping: 20 });
  const ty = useSpring(my, { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const r = ref.current!.getBoundingClientRect();
    mx.set(e.clientX - r.left - r.width / 2);
    my.set(e.clientY - r.top - r.height / 2);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-hover
      aria-label={`Open ${item.name} in a new tab`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.7, delay: 0.1 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.97 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 800 }}
      className="group relative block overflow-hidden rounded-3xl"
    >
      {/* gradient border */}
      <div
        className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${item.gradient} opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
      />
      {/* inner glass */}
      <div className="relative m-[1.5px] rounded-3xl bg-black/60 p-5 backdrop-blur-xl sm:p-6">
        {/* glow */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(220px circle at var(--mx,50%) var(--my,50%), ${item.accent}33, transparent 60%)`,
          }}
        />
        <motion.div
          style={{ x: tx, y: ty }}
          className="flex items-center gap-4"
        >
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
            <div className="truncate text-xs text-white/50 sm:text-sm">{item.handle}</div>
          </div>
          <motion.div
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/80 ring-1 ring-white/10 transition-all duration-500 group-hover:bg-white/15 group-hover:text-white"
            whileHover={{ rotate: 0 }}
          >
            <motion.span
              initial={{ x: 0, y: 0 }}
              animate={{}}
              className="inline-flex transition-transform duration-500 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
            >
              <HiArrowUpRight />
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
    </motion.a>
  );
}