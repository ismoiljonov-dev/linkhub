export type SeasonKey = "spring" | "summer" | "autumn" | "winter";

export type Season = {
  key: SeasonKey;
  label: string;
  emoji: string;
  bg: string; // base gradient
  blobA: string;
  blobB: string;
  blobC: string;
  ring: string;
  text: string;
  particle: string;
};

export const seasons: Record<SeasonKey, Season> = {
  spring: {
    key: "spring",
    label: "Spring",
    emoji: "🌸",
    bg: "radial-gradient(ellipse at 20% 0%, #2a1530 0%, #0d0717 55%, #060309 100%)",
    blobA: "#f0a8d0",
    blobB: "#b692ff",
    blobC: "#7ddca0",
    ring: "#f5b8de",
    text: "#fce7f3",
    particle: "#ffc7e3",
  },
  summer: {
    key: "summer",
    label: "Summer",
    emoji: "☀️",
    bg: "radial-gradient(ellipse at 50% 0%, #2a1a08 0%, #120a04 55%, #060402 100%)",
    blobA: "#ffb547",
    blobB: "#ff7849",
    blobC: "#ffd966",
    ring: "#ffc966",
    text: "#fff4d6",
    particle: "#ffd98a",
  },
  autumn: {
    key: "autumn",
    label: "Autumn",
    emoji: "🍂",
    bg: "radial-gradient(ellipse at 80% 0%, #2a1408 0%, #150a05 55%, #070302 100%)",
    blobA: "#d97742",
    blobB: "#8b3a1f",
    blobC: "#e0a060",
    ring: "#e89060",
    text: "#fde4cf",
    particle: "#e89060",
  },
  winter: {
    key: "winter",
    label: "Winter",
    emoji: "❄️",
    bg: "radial-gradient(ellipse at 50% 0%, #0a1828 0%, #050b15 55%, #02050a 100%)",
    blobA: "#7cc9ff",
    blobB: "#a0b9ff",
    blobC: "#cfeaff",
    ring: "#a8d8ff",
    text: "#e0f0ff",
    particle: "#ffffff",
  },
};