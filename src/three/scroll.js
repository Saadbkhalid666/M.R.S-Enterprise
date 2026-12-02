// Pure helpers shared by the showcase (DOM) and the 3D stage; no three.js import.
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
// Dwell on each scene, then move quickly to the next one.
export const plateau = (s, n) => { const f = Math.floor(s); return Math.min(n - 1, f + smooth(0.22, 0.78, s - f)); };
