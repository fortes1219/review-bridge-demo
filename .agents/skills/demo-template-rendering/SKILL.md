---
name: demo-template-rendering
description: Build or review data-driven Vue template composition and white-label visual variants for review-bridge-demo. Use when configuration selects, orders, hides, or supplies props to rendered sections.
---

# Template rendering and visual variants

Add a configuration-driven renderer when a page has a real composition variant. Keep the common page shell, feature state, and navigation centralized. A variant declares which sections to render, their order, and the supported props. The sections implement their behavior and the theme supplies visual values.

- Use an ordered list of typed section keys and a known registry of Vue components or loaders. Keep section props typed at that boundary. A registry may use explicit imports or a Vite glob with explicit keys. Resolve only registered components.
- Keep section identity stable through render and reorder operations. Reuse async component definitions across reactive updates. Use stable keys with `<component :is>` and evaluate optional visibility at the composition boundary.
- Make invalid config visible in verification. Define a safe fallback for an optional section and surface a missing required section as a validation failure. Check order, disabled sections, and the variant's assets and props in the browser.
- Keep the scene's render loop and timeline owned by the Starship feature. Pass visual or content options to that owner when composing a variant. Read [demo-scss-tokens](../demo-scss-tokens/SKILL.md) for theme values.
