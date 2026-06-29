import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { Season } from "@/data/seasons";

export function AnimatedBackground({ season }: { season: Season }) {
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.4 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMouse({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ background: season.bg }}
    >
      {/* Aurora gradient */}
      <motion.div
        key={season.key + "-aurora"}
        className="absolute inset-0 opacity-60"
        style={{
          background: `conic-gradient(from 90deg at 50% 50%, ${season.blobA}22, ${season.blobB}22, ${season.blobC}22, ${season.blobA}22)`,
          filter: "blur(80px)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating blobs */}
      <motion.div
        className="absolute h-[40rem] w-[40rem] rounded-full"
        style={{
          background: season.blobA,
          filter: "blur(120px)",
          opacity: 0.35,
          top: "-10%",
          left: "-10%",
        }}
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute h-[35rem] w-[35rem] rounded-full"
        style={{
          background: season.blobB,
          filter: "blur(140px)",
          opacity: 0.3,
          bottom: "-15%",
          right: "-10%",
        }}
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute h-[28rem] w-[28rem] rounded-full"
        style={{
          background: season.blobC,
          filter: "blur(110px)",
          opacity: 0.25,
          top: "30%",
          right: "20%",
        }}
        animate={{ x: [0, 30, 0], y: [0, 60, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Mouse reactive glow */}
      <div
        className="absolute inset-0 transition-[background] duration-500"
        style={{
          background: `radial-gradient(600px circle at ${mouse.x * 100}% ${mouse.y * 100}%, ${season.ring}1a, transparent 60%)`,
        }}
      />

      {/* Seasonal particles */}
      <SeasonalParticles season={season} />

      {/* Noise */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>\")",
        }}
      />
    </div>
  );
}

function SeasonalParticles({ season }: { season: Season }) {
  const count = 28;
  const items = Array.from({ length: count });
  return (
    <div className="absolute inset-0">
      {items.map((_, i) => {
        const left = (i * 37) % 100;
        const delay = (i * 0.4) % 8;
        const duration = 10 + ((i * 7) % 12);
        const size = 4 + (i % 5) * 2;

        if (season.key === "winter") {
          return (
            <motion.span
              key={i}
              className="absolute top-[-5%] rounded-full"
              style={{
                left: `${left}%`,
                width: size,
                height: size,
                background: season.particle,
                boxShadow: `0 0 ${size * 2}px ${season.particle}`,
                opacity: 0.85,
              }}
              animate={{ y: ["0vh", "110vh"], x: [0, 20, -20, 0] }}
              transition={{ duration, repeat: Infinity, delay, ease: "linear" }}
            />
          );
        }

        if (season.key === "autumn") {
          return (
            <motion.span
              key={i}
              className="absolute top-[-5%]"
              style={{
                left: `${left}%`,
                width: size + 6,
                height: size + 2,
                background: season.particle,
                borderRadius: "60% 20% 60% 20%",
                opacity: 0.7,
              }}
              animate={{ y: ["0vh", "110vh"], rotate: [0, 360], x: [0, 40, -40, 0] }}
              transition={{ duration: duration + 6, repeat: Infinity, delay, ease: "linear" }}
            />
          );
        }

        if (season.key === "spring") {
          return (
            <motion.span
              key={i}
              className="absolute top-[-5%]"
              style={{
                left: `${left}%`,
                width: size + 4,
                height: size + 4,
                background: season.particle,
                borderRadius: "50% 0 50% 50%",
                opacity: 0.75,
              }}
              animate={{ y: ["0vh", "110vh"], rotate: [0, 180], x: [0, 30, -30, 0] }}
              transition={{ duration: duration + 4, repeat: Infinity, delay, ease: "linear" }}
            />
          );
        }

        // summer dust
        return (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${left}%`,
              top: `${(i * 13) % 100}%`,
              width: size / 2,
              height: size / 2,
              background: season.particle,
              boxShadow: `0 0 ${size * 3}px ${season.particle}`,
              opacity: 0.6,
            }}
            animate={{ y: [0, -40, 0], opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: duration / 2, repeat: Infinity, delay, ease: "easeInOut" }}
          />
        );
      })}
    </div>
  );
}