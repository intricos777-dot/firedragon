# Firedragon Crash Fix — Software-Render Fallback

FireDragon 13.15.1 (Firefox 162.0) crashes with SIGSEGV ~10s after launch under NVIDIA VRAM pressure
(WebRender "Failed to obtain buffer" / NVKMS "Out of memory", e.g. after closing Helldivers 2).

This repo contains a persistent `user.js` that fully disables WebRender, hardware acceleration,
and the GPU process so the browser stays alive under low VRAM.

## Files

- `profile/userjs/crash-fix.user.js` — the prefs to drop into your active Firedragon profile
- `CRASH-FIX-README.md` — this file

## Apply

Copy `crash-fix.user.js` into your active Firedragon profile:

```bash
cp profile/userjs/crash-fix.user.js ~/.firedragon/<your-profile>/user.js
```

Then restart Firedragon. `user.js` is applied at every startup and is not overwritten like `prefs.js`.

## What it disables

- WebRender (master switch + per-content + compositor + software)
- Hardware-accelerated layers/compositor
- GPU process (`gfx.process.force.enabled = false`)
- Hardware canvas/content acceleration
- Hardware video decoding (VA-API)

## Re-enable hardware acceleration

When VRAM pressure is gone, set these prefs back to `true` (or remove `user.js`):

- `gfx.webrender.enabled`
- `gfx.webrender.all`
- `layers.acceleration.disabled`
- `gfx.process.force.enabled`
- `media.hardware-video-decoding.enabled`

And set `gfx.webrender.software` / `layers.acceleration.force-enabled` back to `false`.
