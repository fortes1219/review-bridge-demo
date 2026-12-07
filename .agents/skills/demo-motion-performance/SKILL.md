---
name: demo-motion-performance
description: Implement or review heap behavior, WebGL resources, scroll animation, and transition performance in review-bridge-demo. Use for Three.js, GSAP, requestAnimationFrame, listeners, layout measurement, or slow and leaking transitions.
---

# Motion and heap verification

## Own the resources

- Keep one canvas, renderer, scene, and animation loop for the three Starship scenes. Create them at the feature boundary. Make progress drive camera, effects, and HUD deterministically in both directions, including jumps across scene boundaries.
- Keep Three.js objects and per-frame values in the scene runtime. Expose only state the Vue UI needs. Reuse vectors, arrays, and other hot-path objects when practical. Keep DOM measurement and writes out of each other's tight loops. Animate DOM movement primarily with transform and opacity, and trace expensive filters or effects on the intended viewport.
- Stop the loop before teardown. Unregister listeners and observers, clear timers, and revert animations and scroll triggers scoped to that feature. Dispose geometries, materials, textures, render targets, and the renderer according to ownership. Release retained references and handle a late asset load after teardown. Shared assets are released by their owner after their last consumer.
- Keep cleanup safe after a partial mount and when called more than once. Check resize, backgrounding, remounting, and reduced motion. Make reduced motion and the WebGL fallback usable with a stable layout.

## Gather browser evidence for a relevant change

1. Record browser, viewport, and the steps used. Warm up the actual page, then trace idle motion, a forward and reverse scroll, rapid interruption, and repeated exit and re-entry to the view. Use 1920×1080 for the recording scenario and a mobile viewport if the change affects mobile rendering.
2. In the Performance panel, inspect frame timing and recurring dropped frames, long tasks, and layout or paint work at scene boundaries. Verify one active canvas and render loop and inspect reduced motion. Compare on the same setup when claiming an improvement.
3. Compare heap snapshots after equivalent warm-up and cleanup points across repeated cycles. Look for retained canvases, detached nodes, animation callbacks, and steadily increasing retained objects. Inspect `renderer.info` resource counts as a separate signal for WebGL resources. Report the observed trend, the suspected owner if growth persists, and any measurements that could not run.

Use `npm run verify` for the project's automated checks. For a motion or heap change, include the separate browser observations in the work-order evidence. Keep raw traces and heap captures in an ignored local directory such as `test-results/`.

For the profiling and teardown APIs, see [Chrome memory debugging](https://developer.chrome.com/docs/devtools/memory-problems) and [GSAP scoped cleanup](<https://gsap.com/docs/v3/GSAP/gsap.context()/>).
