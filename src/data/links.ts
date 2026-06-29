import {
  FaInstagram,
  FaTelegram,
  FaGithub,
  FaLinkedin,
  FaYoutube,
  FaDiscord,
  FaXTwitter,
} from "react-icons/fa6";
import { HiGlobeAlt } from "react-icons/hi2";
import type { IconType } from "react-icons";

export type LinkItem = {
  name: string;
  handle: string;
  url: string;
  icon: IconType;
  gradient: string;
  accent: string;
};

export const links: LinkItem[] = [
  {
    name: "Instagram",
    handle: "@ismoiljonov__d",
    url: "https://instagram.com/ismoiljonov__d",
    icon: FaInstagram,
    gradient: "from-[#f58529] via-[#dd2a7b] to-[#8134af]",
    accent: "#dd2a7b",
  },
  {
    name: "Telegram",
    handle: "t.me/ismoiljonovd",
    url: "https://telegram.org/ismoiljonovd",
    icon: FaTelegram,
    gradient: "from-[#37bbfe] to-[#007dbb]",
    accent: "#37bbfe",
  },
  {
    name: "GitHub",
    handle: "github.com/ismoiljonov-dev",
    url: "https://github.com/ismoiljonov-dev",
    icon: FaGithub,
    gradient: "from-[#6e7681] to-[#1f2328]",
    accent: "#8b949e",
  },
  {
    name: "LinkedIn",
    handle: "/in/dilshodbekismoiljonov",
    url: "https://linkedin.com/in/dilshodbekismoiljonov",
    icon: FaLinkedin,
    gradient: "from-[#0a66c2] to-[#004182]",
    accent: "#0a66c2",
  },
  {
    name: "Portfolio",
    handle: "SeventeenUz",
    url: "https://seventeenuz.netlify.app/",
    icon: HiGlobeAlt,
    gradient: "from-[#a78bfa] via-[#7c3aed] to-[#4c1d95]",
    accent: "#a78bfa",
  },
  // {
  //   name: "YouTube",
  //   handle: "@yourchannel",
  //   url: "https://youtube.com",
  //   icon: FaYoutube,
  //   gradient: "from-[#ff5757] to-[#cc0000]",
  //   accent: "#ff5757",
  // },
  // {
  //   name: "Discord",
  //   handle: "discord.gg/you",
  //   url: "https://discord.com",
  //   icon: FaDiscord,
  //   gradient: "from-[#7289da] to-[#4752c4]",
  //   accent: "#7289da",
  // },
  {
    name: "X",
    handle: "@Dilshodbek56454",
    url: "https://x.com/Dilshodbek56454",
    icon: FaXTwitter,
    gradient: "from-[#1a1a1a] to-[#000000]",
    accent: "#ffffff",
  },
];