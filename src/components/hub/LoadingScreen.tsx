import { motion } from "framer-motion";

export function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(20px)" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative flex flex-col items-center gap-6">
        <div className="relative h-16 w-16">
          <motion.span
            className="absolute inset-0 rounded-full border border-white/15"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            style={{ borderTopColor: "rgba(255,255,255,0.85)" }}
          />
          <motion.span
            className="absolute inset-2 rounded-full border border-white/10"
            animate={{ rotate: -360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            style={{ borderTopColor: "rgba(255,255,255,0.5)" }}
          />
          <motion.span
            className="absolute inset-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
            animate={{ scale: [1, 1.6, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <motion.div
          className="font-display text-xs uppercase tracking-[0.4em] text-white/40"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        >
          Loading
        </motion.div>
      </div>
    </motion.div>
  );
}