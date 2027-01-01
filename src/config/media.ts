// ─────────────────────────────────────────────────────────────
// MEDIA CONFIG — paste your links here.
//
// Video: a direct .mp4 URL, or a file placed in /public.
//   const VIDEO_URL = "YOUR_VIDEO_URL_HERE.mp4";
// Model: a .glb URL (hosted, or a file in /public/models).
//   const MODEL_GLB_URL = "./ravanahatha.glb";
//
// Leave either value as the YOUR_… placeholder to show the
// on-page fallback instead of a broken player.
// ─────────────────────────────────────────────────────────────

export const VIDEO_URL = "/media/ravanahatha-performance.mp4";

export const MODEL_GLB_URL = "/models/ravanahatha.glb";

export const VIDEO_POSTER = "/media/poster.jpg";

export function isMediaConfigured(url: string) {
  const value = url.trim();
  if (!value) return false;
  if (value.includes("YOUR_VIDEO_URL_HERE")) return false;
  if (value.includes("YOUR_MODEL_URL_HERE")) return false;
  return true;
}
