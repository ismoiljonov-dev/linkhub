import { o as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { i as AnimatePresence, n as useMotionValue, r as motion, t as useSpring } from "../_libs/framer-motion.mjs";
import { a as FaLinkedin, i as FaInstagram, n as HiGlobeAlt, o as FaTelegram, r as FaGithub, s as FaXTwitter, t as HiArrowUpRight } from "../_libs/react-icons.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CWLlSVpV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var links = [
	{
		name: "Instagram",
		handle: "@ismoiljonov__d",
		url: "https://instagram.com/ismoiljonov__d",
		icon: FaInstagram,
		gradient: "from-[#f58529] via-[#dd2a7b] to-[#8134af]",
		accent: "#dd2a7b"
	},
	{
		name: "Telegram",
		handle: "t.me/ismoiljonovd",
		url: "https://telegram.org/ismoiljonovd",
		icon: FaTelegram,
		gradient: "from-[#37bbfe] to-[#007dbb]",
		accent: "#37bbfe"
	},
	{
		name: "GitHub",
		handle: "github.com/ismoiljonov-dev",
		url: "https://github.com/ismoiljonov-dev",
		icon: FaGithub,
		gradient: "from-[#6e7681] to-[#1f2328]",
		accent: "#8b949e"
	},
	{
		name: "LinkedIn",
		handle: "/in/dilshodbekismoiljonov",
		url: "https://linkedin.com/in/dilshodbekismoiljonov",
		icon: FaLinkedin,
		gradient: "from-[#0a66c2] to-[#004182]",
		accent: "#0a66c2"
	},
	{
		name: "Portfolio",
		handle: "SeventeenUz",
		url: "https://seventeenuz.netlify.app/",
		icon: HiGlobeAlt,
		gradient: "from-[#a78bfa] via-[#7c3aed] to-[#4c1d95]",
		accent: "#a78bfa"
	},
	{
		name: "X",
		handle: "@Dilshodbek56454",
		url: "https://x.com/Dilshodbek56454",
		icon: FaXTwitter,
		gradient: "from-[#1a1a1a] to-[#000000]",
		accent: "#ffffff"
	}
];
var seasons = {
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
		particle: "#ffc7e3"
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
		particle: "#ffd98a"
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
		particle: "#e89060"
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
		particle: "#ffffff"
	}
};
function AnimatedBackground({ season }) {
	const [mouse, setMouse] = (0, import_react.useState)({
		x: .5,
		y: .4
	});
	(0, import_react.useEffect)(() => {
		const onMove = (e) => {
			setMouse({
				x: e.clientX / window.innerWidth,
				y: e.clientY / window.innerHeight
			});
		};
		window.addEventListener("mousemove", onMove);
		return () => window.removeEventListener("mousemove", onMove);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-hidden": true,
		className: "pointer-events-none fixed inset-0 -z-10 overflow-hidden",
		style: { background: season.bg },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				className: "absolute inset-0 opacity-60",
				style: {
					background: `conic-gradient(from 90deg at 50% 50%, ${season.blobA}22, ${season.blobB}22, ${season.blobC}22, ${season.blobA}22)`,
					filter: "blur(80px)"
				},
				animate: { rotate: 360 },
				transition: {
					duration: 80,
					repeat: Infinity,
					ease: "linear"
				}
			}, season.key + "-aurora"),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				className: "absolute h-[40rem] w-[40rem] rounded-full",
				style: {
					background: season.blobA,
					filter: "blur(120px)",
					opacity: .35,
					top: "-10%",
					left: "-10%"
				},
				animate: {
					x: [
						0,
						60,
						0
					],
					y: [
						0,
						40,
						0
					]
				},
				transition: {
					duration: 18,
					repeat: Infinity,
					ease: "easeInOut"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				className: "absolute h-[35rem] w-[35rem] rounded-full",
				style: {
					background: season.blobB,
					filter: "blur(140px)",
					opacity: .3,
					bottom: "-15%",
					right: "-10%"
				},
				animate: {
					x: [
						0,
						-50,
						0
					],
					y: [
						0,
						-30,
						0
					]
				},
				transition: {
					duration: 22,
					repeat: Infinity,
					ease: "easeInOut"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				className: "absolute h-[28rem] w-[28rem] rounded-full",
				style: {
					background: season.blobC,
					filter: "blur(110px)",
					opacity: .25,
					top: "30%",
					right: "20%"
				},
				animate: {
					x: [
						0,
						30,
						0
					],
					y: [
						0,
						60,
						0
					]
				},
				transition: {
					duration: 26,
					repeat: Infinity,
					ease: "easeInOut"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 transition-[background] duration-500",
				style: { background: `radial-gradient(600px circle at ${mouse.x * 100}% ${mouse.y * 100}%, ${season.ring}1a, transparent 60%)` }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SeasonalParticles, { season }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 opacity-[0.05] mix-blend-overlay",
				style: { backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>\")" }
			})
		]
	});
}
function SeasonalParticles({ season }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0",
		children: Array.from({ length: 28 }).map((_, i) => {
			const left = i * 37 % 100;
			const delay = i * .4 % 8;
			const duration = 10 + i * 7 % 12;
			const size = 4 + i % 5 * 2;
			if (season.key === "winter") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				className: "absolute top-[-5%] rounded-full",
				style: {
					left: `${left}%`,
					width: size,
					height: size,
					background: season.particle,
					boxShadow: `0 0 ${size * 2}px ${season.particle}`,
					opacity: .85
				},
				animate: {
					y: ["0vh", "110vh"],
					x: [
						0,
						20,
						-20,
						0
					]
				},
				transition: {
					duration,
					repeat: Infinity,
					delay,
					ease: "linear"
				}
			}, i);
			if (season.key === "autumn") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				className: "absolute top-[-5%]",
				style: {
					left: `${left}%`,
					width: size + 6,
					height: size + 2,
					background: season.particle,
					borderRadius: "60% 20% 60% 20%",
					opacity: .7
				},
				animate: {
					y: ["0vh", "110vh"],
					rotate: [0, 360],
					x: [
						0,
						40,
						-40,
						0
					]
				},
				transition: {
					duration: duration + 6,
					repeat: Infinity,
					delay,
					ease: "linear"
				}
			}, i);
			if (season.key === "spring") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				className: "absolute top-[-5%]",
				style: {
					left: `${left}%`,
					width: size + 4,
					height: size + 4,
					background: season.particle,
					borderRadius: "50% 0 50% 50%",
					opacity: .75
				},
				animate: {
					y: ["0vh", "110vh"],
					rotate: [0, 180],
					x: [
						0,
						30,
						-30,
						0
					]
				},
				transition: {
					duration: duration + 4,
					repeat: Infinity,
					delay,
					ease: "linear"
				}
			}, i);
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				className: "absolute rounded-full",
				style: {
					left: `${left}%`,
					top: `${i * 13 % 100}%`,
					width: size / 2,
					height: size / 2,
					background: season.particle,
					boxShadow: `0 0 ${size * 3}px ${season.particle}`,
					opacity: .6
				},
				animate: {
					y: [
						0,
						-40,
						0
					],
					opacity: [
						.3,
						.9,
						.3
					]
				},
				transition: {
					duration: duration / 2,
					repeat: Infinity,
					delay,
					ease: "easeInOut"
				}
			}, i);
		})
	});
}
function Cursor({ accent }) {
	const [enabled, setEnabled] = (0, import_react.useState)(false);
	const [hovering, setHovering] = (0, import_react.useState)(false);
	const x = useMotionValue(-100);
	const y = useMotionValue(-100);
	const sx = useSpring(x, {
		stiffness: 400,
		damping: 40,
		mass: .4
	});
	const sy = useSpring(y, {
		stiffness: 400,
		damping: 40,
		mass: .4
	});
	(0, import_react.useEffect)(() => {
		if (!window.matchMedia("(pointer: fine)").matches) return;
		setEnabled(true);
		document.documentElement.style.cursor = "none";
		const onMove = (e) => {
			x.set(e.clientX);
			y.set(e.clientY);
			const t = e.target;
			setHovering(!!t?.closest("[data-cursor-hover]"));
		};
		window.addEventListener("mousemove", onMove);
		return () => {
			window.removeEventListener("mousemove", onMove);
			document.documentElement.style.cursor = "";
		};
	}, [x, y]);
	if (!enabled) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		className: "pointer-events-none fixed left-0 top-0 z-[100] rounded-full",
		style: {
			x,
			y,
			width: 6,
			height: 6,
			translateX: "-50%",
			translateY: "-50%",
			background: accent,
			boxShadow: `0 0 12px ${accent}`
		}
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		className: "pointer-events-none fixed left-0 top-0 z-[99] rounded-full border",
		animate: {
			width: hovering ? 56 : 28,
			height: hovering ? 56 : 28,
			opacity: hovering ? .9 : .5
		},
		transition: {
			type: "spring",
			stiffness: 250,
			damping: 20
		},
		style: {
			x: sx,
			y: sy,
			translateX: "-50%",
			translateY: "-50%",
			borderColor: accent,
			backdropFilter: "blur(2px)"
		}
	})] });
}
function LinkCard({ item, index }) {
	const Icon = item.icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.a, {
		href: item.url,
		target: "_blank",
		rel: "noopener noreferrer",
		"data-cursor-hover": true,
		"aria-label": `Open ${item.name} in a new tab`,
		initial: {
			opacity: 0,
			y: 20
		},
		animate: {
			opacity: 1,
			y: 0
		},
		transition: {
			duration: .6,
			delay: .1 + index * .06,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		whileHover: { y: -3 },
		whileTap: { scale: .98 },
		className: "group relative block overflow-hidden rounded-3xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `absolute inset-0 rounded-3xl bg-gradient-to-br ${item.gradient} opacity-60 transition-opacity duration-500 group-hover:opacity-100` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative m-[1.5px] rounded-3xl bg-black/60 p-5 backdrop-blur-xl sm:p-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl text-white shadow-lg sm:h-14 sm:w-14",
						style: {
							background: `linear-gradient(135deg, ${item.accent}55, transparent)`,
							boxShadow: `0 8px 30px ${item.accent}40, inset 0 1px 0 #ffffff15`
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-base font-medium tracking-tight text-white/95 sm:text-lg",
							children: item.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "truncate text-xs text-white/50 sm:text-sm",
							children: item.handle
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/80 ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-white/15 group-hover:text-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-flex transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HiArrowUpRight, {})
						})
					})
				]
			})
		})]
	});
}
function SeasonSelector({ value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed bottom-6 left-1/2 z-50 -translate-x-1/2",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] p-2 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.4)]",
			children: [
				"spring",
				"summer",
				"autumn",
				"winter"
			].map((k) => {
				const s = seasons[k];
				const active = value === k;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => onChange(k),
					"data-cursor-hover": true,
					"aria-label": `Switch to ${s.label}`,
					"aria-pressed": active,
					className: "relative flex h-11 w-11 items-center justify-center rounded-full text-lg transition-transform duration-300 hover:scale-110 sm:h-12 sm:w-12",
					children: [
						active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							layoutId: "season-active",
							className: "absolute inset-0 rounded-full",
							style: {
								background: `radial-gradient(circle, ${s.ring}55, transparent 70%)`,
								boxShadow: `0 0 24px ${s.ring}88, inset 0 0 0 1.5px ${s.ring}`
							},
							transition: {
								type: "spring",
								stiffness: 250,
								damping: 25
							}
						}),
						active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							className: "absolute inset-0 rounded-full",
							style: { boxShadow: `0 0 0 0 ${s.ring}55` },
							animate: { boxShadow: [`0 0 0 0 ${s.ring}55`, `0 0 0 14px ${s.ring}00`] },
							transition: {
								duration: 1.8,
								repeat: Infinity,
								ease: "easeOut"
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "relative",
							children: s.emoji
						})
					]
				}, k);
			})
		})
	});
}
function LoadingScreen() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		className: "fixed inset-0 z-[200] flex items-center justify-center bg-black",
		initial: { opacity: 1 },
		exit: {
			opacity: 0,
			filter: "blur(20px)"
		},
		transition: {
			duration: .8,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex flex-col items-center gap-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-16 w-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
						className: "absolute inset-0 rounded-full border border-white/15",
						animate: { rotate: 360 },
						transition: {
							duration: 3,
							repeat: Infinity,
							ease: "linear"
						},
						style: { borderTopColor: "rgba(255,255,255,0.85)" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
						className: "absolute inset-2 rounded-full border border-white/10",
						animate: { rotate: -360 },
						transition: {
							duration: 2,
							repeat: Infinity,
							ease: "linear"
						},
						style: { borderTopColor: "rgba(255,255,255,0.5)" }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
						className: "absolute inset-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white",
						animate: {
							scale: [
								1,
								1.6,
								1
							],
							opacity: [
								1,
								.5,
								1
							]
						},
						transition: {
							duration: 1.6,
							repeat: Infinity,
							ease: "easeInOut"
						}
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				className: "font-display text-xs uppercase tracking-[0.4em] text-white/40",
				animate: { opacity: [
					.3,
					1,
					.3
				] },
				transition: {
					duration: 1.8,
					repeat: Infinity
				},
				children: "Loading"
			})]
		})
	});
}
function Index() {
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [season, setSeason] = (0, import_react.useState)("winter");
	(0, import_react.useEffect)(() => {
		const saved = localStorage.getItem("hub-season");
		if (saved && saved in seasons) setSeason(saved);
		const t = setTimeout(() => setLoading(false), 1400);
		return () => clearTimeout(t);
	}, []);
	(0, import_react.useEffect)(() => {
		localStorage.setItem("hub-season", season);
	}, [season]);
	const s = seasons[season];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen font-body text-white antialiased",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: loading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingScreen, {}, "loader") }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				transition: {
					duration: .7,
					ease: [
						.22,
						1,
						.36,
						1
					]
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatedBackground, { season: s })
			}, season),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cursor, { accent: s.ring }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "relative mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-start px-5 pt-20 pb-36 sm:pt-28",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.header, {
						initial: {
							opacity: 0,
							y: 20,
							filter: "blur(12px)"
						},
						animate: {
							opacity: 1,
							y: 0,
							filter: "blur(0px)"
						},
						transition: {
							duration: .9,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						className: "mb-12 flex flex-col items-center text-center sm:mb-14",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								className: "mb-5 flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-xl",
								animate: { y: [
									0,
									-6,
									0
								] },
								transition: {
									duration: 5,
									repeat: Infinity,
									ease: "easeInOut"
								},
								style: { boxShadow: `0 10px 50px ${s.ring}33, inset 0 1px 0 #ffffff20` },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-3xl",
									children: s.emoji
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "font-display text-3xl font-semibold tracking-tight sm:text-5xl",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "bg-clip-text text-transparent",
										style: { backgroundImage: `linear-gradient(180deg, #ffffff 0%, ${s.text} 100%)` },
										children: "All my worlds,"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-white/60",
										children: "one elegant page."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 max-w-md text-sm text-white/45 sm:text-base",
								children: "Pick a destination — every link opens in a new tab."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4",
						"aria-label": "Links",
						children: links.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LinkCard, {
							item: l,
							index: i
						}, l.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.footer, {
						initial: { opacity: 0 },
						animate: { opacity: 1 },
						transition: {
							delay: 1.2,
							duration: .8
						},
						className: "mt-16 text-center text-[11px] uppercase tracking-[0.35em] text-white/30",
						children: ["Crafted with care · ", (/* @__PURE__ */ new Date()).getFullYear()]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SeasonSelector, {
				value: season,
				onChange: setSeason
			})
		]
	});
}
//#endregion
export { Index as component };
