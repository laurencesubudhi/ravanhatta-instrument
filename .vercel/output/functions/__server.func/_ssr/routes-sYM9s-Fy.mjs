import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as RotateCcw, r as Download } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-sYM9s-Fy.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var VIDEO_URL = "/media/ravanahatha-performance.mp4";
var MODEL_GLB_URL = "/models/ravanahatha.glb";
var VIDEO_POSTER = "/media/poster.jpg";
function isMediaConfigured(url) {
	const value = url.trim();
	if (!value) return false;
	if (value.includes("YOUR_VIDEO_URL_HERE")) return false;
	if (value.includes("YOUR_MODEL_URL_HERE")) return false;
	return true;
}
var INITIAL_ORBIT = "18deg 78deg auto";
function Showcase() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "site-header",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "brand",
				href: "#top",
				children: "RAVANAHATHA"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "nav",
				"aria-label": "Page",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#performance",
						children: "Watch"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#model",
						children: "Model"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#story",
						children: "Story"
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Performance, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ModelStage, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Story, {})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
			className: "site-footer",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterRule, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "footer-name",
					children: "RAVANAHATHA"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Voice of the Thar — coconut shell, bamboo, and horsehair." })
			]
		})
	] });
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "hero",
		id: "top",
		"aria-labelledby": "hero-title",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "dust",
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "hero-frame",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hero-copy",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Rajasthan · The Thar"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						id: "hero-title",
						children: "The Ravanahatha: Voice of the Thar Desert"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "lede",
						children: "A bowed fiddle of coconut shell, bamboo, and horsehair. Legend places it in Ravana’s hands. The desert still plays it in the open air — at fairs, weddings, and through the long night of an epic."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hero-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "btn btn-gold",
							href: "#performance",
							children: "Watch Performance"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "btn btn-ghost",
							href: "#model",
							children: "Explore 3D Model"
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstrumentMark, {})]
		})]
	});
}
function Performance() {
	const ready = isMediaConfigured(VIDEO_URL);
	const [broken, setBroken] = (0, import_react.useState)(false);
	const showPlayer = ready && !broken;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section sheet",
		id: "performance",
		"aria-labelledby": "performance-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Jaisalmer"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "performance-title",
					children: "A player of the desert"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "section-lead",
					children: "Horsehair on steel, bells on the bow, and a voice made to carry across sandstone. The film is the instrument as it is actually played — upright, outdoors, unhurried."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
					className: "jharokha",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "jharokha-opening",
						children: showPlayer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							className: "stage-video",
							controls: true,
							preload: "metadata",
							playsInline: true,
							poster: VIDEO_POSTER,
							src: VIDEO_URL,
							onError: () => setBroken(true),
							children: "This browser cannot play the performance film."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "media-fallback",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The performance film is not linked yet." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Paste a direct .mp4 address into ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "VIDEO_URL" }),
								" at the top of the media config — or replace the placeholder",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "YOUR_VIDEO_URL_HERE.mp4" }),
								"."
							] })] })
						})
					})
				}),
				showPlayer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "actions",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "btn btn-gold",
						href: VIDEO_URL,
						download: "ravanahatha-jaisalmer.mp4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { "aria-hidden": "true" }), "Download Video"]
					})
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "caption",
					children: "Ravanahatha player, Jaisalmer, Rajasthan. The little bells on the bow keep time with the stroke."
				})
			]
		})
	});
}
function ModelStage() {
	const ready = isMediaConfigured(MODEL_GLB_URL);
	const viewerRef = (0, import_react.useRef)(null);
	const [broken, setBroken] = (0, import_react.useState)(false);
	const [spin, setSpin] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
		const apply = () => setSpin(!motion.matches);
		apply();
		motion.addEventListener("change", apply);
		let cancelled = false;
		import("../_libs/@google/model-viewer+[...].mjs").catch(() => {
			if (!cancelled) setBroken(true);
		});
		return () => {
			cancelled = true;
			motion.removeEventListener("change", apply);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const el = viewerRef.current;
		if (!el || !ready) return;
		const onError = () => setBroken(true);
		el.addEventListener("error", onError);
		return () => el.removeEventListener("error", onError);
	}, [ready]);
	function resetView() {
		const el = viewerRef.current;
		if (!el) return;
		el.cameraTarget = "auto auto auto";
		el.fieldOfView = "auto";
		el.cameraOrbit = INITIAL_ORBIT;
	}
	const showViewer = ready && !broken;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section sheet",
		id: "model",
		"aria-labelledby": "model-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "The instrument in the hand"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "model-title",
					children: "Turn the ravanahatha"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "section-lead",
					children: "Drag to orbit, scroll or pinch to zoom. Neck, coconut shell, bow, and the hanging tassels are all in the scan. The wood tone is a studio finish — the file carried shape, not pigment."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "jharokha",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "jharokha-opening",
						children: showViewer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("model-viewer", {
							ref: viewerRef,
							className: "stage-viewer",
							src: MODEL_GLB_URL,
							alt: "Interactive 3D model of a ravanahatha, with neck, coconut resonator, bow, and tassels",
							"camera-controls": true,
							"auto-rotate": spin,
							"auto-rotate-delay": "400",
							"rotation-per-second": "16deg",
							"camera-orbit": INITIAL_ORBIT,
							"shadow-intensity": "1",
							"shadow-softness": "0.85",
							exposure: "1.08",
							"interaction-prompt": "auto",
							"touch-action": "pan-y",
							loading: "eager",
							"interpolation-decay": "80"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "media-fallback",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The 3D model is not available yet." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Point ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "MODEL_GLB_URL" }),
								" at a .glb file — a path such as",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "./ravanahatha.glb" }),
								", or a hosted link."
							] })] })
						})
					})
				}),
				ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "actions",
					children: [showViewer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "btn btn-line",
						type: "button",
						onClick: resetView,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { "aria-hidden": "true" }), "Reset View"]
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "btn btn-gold",
						href: MODEL_GLB_URL,
						download: "ravanahatha.glb",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { "aria-hidden": "true" }), "Download 3D Model (.glb)"]
					})]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "hint",
					children: "Drag to turn · scroll or pinch to come closer."
				})
			]
		})
	});
}
function Story() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section sheet",
		id: "story",
		"aria-labelledby": "story-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "What it carries"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "story-title",
					children: "Three things the desert still remembers"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "section-lead",
					children: "Not a court relic. A working voice — small enough to walk with, loud enough for a courtyard."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "story-grid",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "story-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "index",
									children: "01"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "History & Legend" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The name holds a story: Ravana’s hand. He is said to have drawn a bow across a stringed coconut shell to please Shiva. Players treat the ravanahatha as one of the oldest bowed lutes of the subcontinent, a desert ancestor of the violin that travelled west along trade routes. In Rajasthan it never retired indoors." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "story-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "index",
									children: "02"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Anatomy" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A half coconut shell, skinned with hide, is the resonator. A long bamboo neck rises from it, fretless under the fingers. Melody strings run the stick, with sympathetic strings beneath that bloom when the note is true. The bow is wood and horsehair, often hung with tiny bells, so every stroke keeps time." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "story-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "index",
									children: "03"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Musical Role" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This is the instrument of the Bhopas, priest-singers who unroll Pabuji ki Phad and recite that epic through the night. The ravanahatha is the thread the painting is read along — a grainy, singing drone, bow-bells ticking like anklets. Beyond the phad it leads weddings, cattle fairs, and street circles across the Thar." })
							]
						})
					]
				})
			]
		})
	});
}
function InstrumentMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className: "instrument-mark",
		viewBox: "0 0 240 560",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "wood",
				d: "M176 62 C214 170 208 360 148 512"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "hair",
				d: "M168 74 C200 176 194 352 144 492"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				className: "tassel-soft",
				cx: "198",
				cy: "168",
				r: "5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				className: "tassel",
				cx: "204",
				cy: "248",
				r: "5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				className: "tassel-soft",
				cx: "196",
				cy: "332",
				r: "4.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				className: "tassel",
				cx: "176",
				cy: "412",
				r: "4.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "shell",
				d: "M118 36 C128 36 136 46 136 62 L146 418 C148 452 136 478 118 486 C100 478 90 452 92 418 L102 62 C102 46 108 36 118 36 Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "wood",
				d: "M104 48 H132"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "wood",
				d: "M108 78 H86"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				className: "wood",
				cx: "78",
				cy: "78",
				r: "7"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "wood",
				d: "M110 112 H84"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				className: "wood",
				cx: "76",
				cy: "112",
				r: "6.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "wood",
				d: "M110 146 H88"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				className: "wood",
				cx: "80",
				cy: "146",
				r: "6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "hair",
				d: "M118 58 L118 452"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "wood",
				d: "M96 168 C78 210 70 300 74 390"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				className: "tassel",
				cx: "86",
				cy: "196",
				r: "7"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				className: "tassel-soft",
				cx: "78",
				cy: "232",
				r: "6.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				className: "tassel",
				cx: "74",
				cy: "270",
				r: "7"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				className: "tassel-soft",
				cx: "72",
				cy: "310",
				r: "6"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				className: "tassel",
				cx: "74",
				cy: "348",
				r: "6.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				className: "tassel-soft",
				cx: "78",
				cy: "384",
				r: "5.5"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				className: "shell",
				cx: "118",
				cy: "508",
				rx: "48",
				ry: "36"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				className: "wood",
				cx: "118",
				cy: "500",
				rx: "22",
				ry: "14"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "wood",
				d: "M104 492 H132"
			})
		]
	});
}
function FooterRule() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className: "footer-rule",
		viewBox: "0 0 640 32",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M8 16 H268",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M372 16 H632",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M320 4 L332 16 L320 28 L308 16 Z",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.2"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "286",
				cy: "16",
				r: "2.2",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "354",
				cy: "16",
				r: "2.2",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M300 16 L308 12 L308 20 Z",
				fill: "var(--color-saffron)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M340 16 L332 12 L332 20 Z",
				fill: "var(--color-saffron)"
			})
		]
	});
}
var SplitComponent = Showcase;
export { SplitComponent as component };
