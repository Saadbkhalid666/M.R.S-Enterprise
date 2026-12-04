# M.R.S Enterprises redesign: notes

Run: `npm install` then `npm run dev` (build: `npm run build`).

## What changed
- All copy lives in `src/data/content.js` (copied verbatim from the old components).
- `src/three/` holds the 3D layer: `models.jsx` (nine procedural PBR product models), `ServicesStage.jsx`, `HeroScene.jsx`, `parts.jsx`, `studio.jsx`.
- Services showcase = `components/ProductsSection.jsx` (id `products`). Desktop with WebGL: pinned scroll theatre. Mobile, reduced-motion, no-WebGL: photo list.
- New deps: three, @react-three/fiber (v8, for React 18), @react-three/drei, gsap, @fontsource-variable/archivo, @fontsource-variable/newsreader.
- Photos converted to optimized .webp (originals left in place; safe to delete the unused big .jpg/.jpeg/.png).

## Content fixes to review
- Contact phone showed `+93 0321 4243092` (tel link `+9303214243092`); now `+92 3214243092`, matching the footer and WhatsApp link.
- Testimonials: removed placehold.co avatars (initials used) and the empty `, undefined` company suffix.
- Footer placeholder texture URL removed. Hero background now imported (old CSS path was broken in production).
- Flag emoji removed from the sourcing network (they render as letters on Windows).
- Unused: `components/Services/Services.jsx`, `common/Button|Card|Section|Container|AnimatedHeading`, framer-motion/aos/swiper etc. can be removed.
