# Firedragon Crash Fix — Software-Render Fallback

FireDragon 13.15.1 (Firefox 162.0) crashes with SIGSEGV ~10s after launch under NVIDIA VRAM pressure
(WebRender "Failed to obtain buffer" / NVKMS "Out of memory", e.g. after closing Helldivers 2).

This repo contains a persistent `user.js` that forces software compositing and disables WebRender +
hardware video decoding so the browser stays alive under low VRAM.

## Apply

Copy `user.js` into your active Firedragon profile:

```bash
cp user.js ~/.firedragon/<your-profile>/user.js
```

Then restart Firedragon. `user.js` is applied at every startup and is not overwritten like `prefs.js`.

## Re-enable hardware acceleration

When VRAM pressure is gone, flip these prefs back to `true`:

- `gfx.webrender.all`
- `layers.acceleration.disabled`
- `media.hardware-video-decoding.enabled`
- `media.ffmpeg.vaapi.enabled`

Set `gfx.webrender.software` and `layers.acceleration.force-enabled` back to `false`.
