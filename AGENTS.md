<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# UIC Studio Repository Guidelines & Core Mechanics

Welcome, Agent. This is a cinematic brutalist digital identity architecture studio website. Below are the structural rules, constraints, and learnings of this codebase that you MUST adhere to without exception.

---

## 1. Next.js 16.2.6 (App Router + Turbopack)
- **Async Route Params**: Dynamic parameter props are Promises. You MUST resolve them before using (e.g. `const resolvedParams = use(params);` in Client Components, or `await params` in Server Components).
- **Hydration Safety**: If browser extensions inject attributes causing mismatches, the root `<html>` tag has been patched with `suppressHydrationWarning`. Do not remove this.

---

## 2. GSAP + React Scroll Pinning & Animation Rule
- **The Pinned Unmount Crash**: If you use GSAP's `ScrollTrigger` with `pin: true`, GSAP wraps the trigger element in a `.pin-spacer` div. 
  - **CRITICAL**: Never pin the top-level section container that React is directly unmounting (e.g., `<section ref={sectionRef}>` at the root of a page component). When routing away, React will attempt to call `parent.removeChild(sectionRef)` and crash with:
    `Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node.`
  - **Solution**: Always wrap the pinned section inside a static React-managed parent `div` container (`containerRef`) which GSAP does not manipulate. React will unmount the parent cleanly, and the browser deletes the inner pinned element and spacer implicitly.
- **Dynamic Viewports on Mobile**: Always target `min-h-[100dvh]` or `100dvh` for horizontal pins or full screen panels to avoid vertical height jumps when mobile browser address bars show/hide.
- **Fail-Safe Opacity Tweens**: When using `.from` scroll animations that hide elements on load (like stagger entrance cards), always set `clearProps: "all"` in GSAP options. This ensures that once the animation plays, GSAP completely strips all inline styles (preventing elements from getting permanently trapped at low opacity if ScrollTrigger calculations are interrupted).

---

## 3. Styling & The Brutalist Design System
- **Specificity & Cards**: The `.neo-card` class in [globals.css](file:///e:/uic-frontend/src/app/globals.css) does **NOT** enforce `bg-neo-white`. This allows inline background utility color classes (like `bg-neo-secondary`, `bg-neo-accent`, `bg-neo-muted`) to apply cleanly without being overridden by stylesheet specificity. If you want a plain card, you must add `bg-neo-white` explicitly inline.
- **Button Micro-Animations**: Global physical switch animations are defined under classes `.neo-btn` and `.neo-btn-secondary`.
  - `hover`: shifts `-2px` in both directions and expands `shadow-neo-md`.
  - `active`: plunges `+4px` down and right and strips shadow (`shadow-none`) for a satisfying mechanical press effect.

---

## 4. Dynamic Pages & Services
- **Services Registry**: Added services are converted to dynamic URL routes by slugifying their text:
  ```typescript
  const slug = service.toLowerCase().replace(/\s+/g, '-');
  ```
- **Unified Route `/services/[slug]`**: All 7 core services route to `/services/[slug]/page.tsx` which contains tailored interactive widgets (Portfolios visualizer, SEO organic projections, Headless CMS drag-and-drop grid builders).
- **NFC Business Card Shortcut**: `/nfc` page simply redirects to `/services/nfc-business-cards` to maintain a DRY, single source of truth for the premium metal card customization platform.
