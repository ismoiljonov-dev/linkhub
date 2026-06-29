import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { links } from "@/data/links";
import { seasons, type SeasonKey } from "@/data/seasons";
import { AnimatedBackground } from "@/components/hub/AnimatedBackground";
import { Cursor } from "@/components/hub/Cursor";
import { LinkCard } from "@/components/hub/LinkCard";
import { SeasonSelector } from "@/components/hub/SeasonSelector";
import { LoadingScreen } from "@/components/hub/LoadingScreen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Link Hub — All my links in one place" },
      {
        name: "description",
        content:
          "A premium animated link hub: Instagram, Telegram, GitHub, LinkedIn, Portfolio, YouTube, Discord and X.",
      },
      { property: "og:title", content: "Link Hub" },
      { property: "og:description", content: "All my links, beautifully crafted." },
    ],
  }),
  component: Index,
});

function Index() {
  const [loading, setLoading] = useState(true);
  const [season, setSeason] = useState<SeasonKey>("winter");

  useEffect(() => {
    const saved = localStorage.getItem("hub-season") as SeasonKey | null;
    if (saved && saved in seasons) setSeason(saved);
    const t = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    localStorage.setItem("hub-season", season);
  }, [season]);

  const s = seasons[season];

  return (
    <div className="relative min-h-screen font-body text-white antialiased">
      <AnimatePresence>{loading && <LoadingScreen key="loader" />}</AnimatePresence>

      <motion.div
        key={season}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <AnimatedBackground season={s} />
      </motion.div>

      <Cursor accent={s.ring} />

      <main className="relative mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-start px-5 pt-20 pb-36 sm:pt-28">
        <motion.header
          initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col items-center text-center sm:mb-14"
        >
          <motion.div
            className="mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-xl"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{ boxShadow: `0 10px 50px ${s.ring}33, inset 0 1px 0 #ffffff20` }}
          >
            <span className="text-3xl">{s.emoji}</span>
          </motion.div>
          <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(180deg, #ffffff 0%, ${s.text} 100%)`,
              }}
            >
              All my worlds,
            </span>
            <br />
            <span className="text-white/60">one elegant page.</span>
          </h1>
          <p className="mt-4 max-w-md text-sm text-white/45 sm:text-base">
            Pick a destination — every link opens in a new tab.
          </p>
        </motion.header>

        <section
          className="grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4"
          aria-label="Links"
        >
          {links.map((l, i) => (
            <LinkCard key={l.name} item={l} index={i} />
          ))}
        </section>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-16 text-center text-[11px] uppercase tracking-[0.35em] text-white/30"
        >
          Crafted with care · {new Date().getFullYear()}
        </motion.footer>
      </main>

      <SeasonSelector value={season} onChange={setSeason} />
    </div>
  );
}