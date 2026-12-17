# Firedragon Crash Fix — Software-Render Fallback (ARCHIVED)

FireDragon 13.15.1 (Firefox 162.0) crashes with SIGSEGV ~10s after launch under NVIDIA VRAM pressure
(WebRender "Failed to obtain buffer" / NVKMS "Out of memory", e.g. after closing Helldivers 2).

This repo previously contained a persistent `user.js` that fully disabled WebRender, hardware acceleration,
and the GPU process so the browser stays alive under low VRAM.

## Status: HARDWARE ACCELERATION RESTORED

The crash-fix has been removed. Hardware acceleration is now enabled via the main `profile/userjs/user.js`.

## Files (Archived)

- `profile/userjs/user.js` — main profile with hardware acceleration enabled
- `CRASH-FIX-README.md` — this file (archived reference)

## What was disabled (for reference)

- WebRender (master switch + per-content + compositor + software)
- Hardware-accelerated layers/compositor
- GPU process (`gfx.process.force.enabled = false`)
- Hardware canvas/content acceleration
- Hardware video decoding (VA-API)

## Re-enable hardware acceleration (done)

The following prefs are now set to hardware-accelerated values in `profile/userjs/user.js`:

- `gfx.webrender.enabled` = true
- `gfx.webrender.all` = true
- `layers.acceleration.disabled` = false
- `gfx.process.force.enabled` = true
- `media.hardware-video-decoding.enabled` = true
- `gfx.webrender.software` = false
- `layers.acceleration.force-enabled` = true
- `gfx.canvas.azure.accelerated` = true
- `gfx.content.azure.accelerated` = true
- `media.ffmpeg.vaapi.enabled` = true

## Re-apply crash fix if needed

If VRAM pressure returns, create a new `profile/userjs/crash-fix.user.js` with the software-render prefs.