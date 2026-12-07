---
name: demo-router-layout
description: Design or review Vue Router entries, route metadata, layout shells, and route transitions in review-bridge-demo. Use when a change affects URLs, navigation, history, or mounting behavior.
---

# Router and layouts

- Use the existing Vue Router and keep route declarations together in `src/router/`. Give destinations stable names. Lazy-load substantial page entries when it keeps unrelated route code out of the initial load.
- Use typed route metadata for a layout decision that multiple routes need to declare, such as page title or navigation visibility. The layout consumes the declaration. Keep the route tree shallow and choose stable keys so a parameter change remounts a view only when its identity changes.
- Put shareable navigation state in the URL. Read it when entering or reloading and keep Back and Forward meaningful. Keep scroll progress and transient animation state with the feature. Starship Odyssey's three scenes share one route.
- When adding a route transition, pair styles and lifecycle work with the mounted view. Check rapid navigation, Back and Forward, and reduced motion. Prefer transform and opacity for moving DOM elements. Read [demo-motion-performance](../demo-motion-performance/SKILL.md) for trace and teardown evidence.
