// Firedragon software-render fallback for low VRAM / GPU contention
// Prevents WebRender "Failed to obtain buffer" -> SIGSEGV crashes under NVIDIA VRAM pressure.
// user.js is applied at every Firefox startup and is not overwritten like prefs.js.

// === Disable WebRender entirely (master switch + per-content) ===
user_pref("gfx.webrender.enabled", false);
user_pref("gfx.webrender.all", false);
user_pref("gfx.webrender.default-content", false);
user_pref("gfx.webrender.compositor", false);
user_pref("gfx.webrender.software", true);

// === Disable hardware-accelerated compositor ===
user_pref("layers.acceleration.disabled", true);
user_pref("layers.acceleration.force-enabled", false);

// === Disable GPU process to avoid NVKMS VRAM allocation entirely ===
user_pref("gfx.process.force.enabled", false);

// === Disable hardware canvas / content acceleration ===
user_pref("gfx.canvas.azure.accelerated", false);
user_pref("gfx.content.azure.accelerated", false);

// === Disable hardware video decoding (VA-API) ===
user_pref("media.hardware-video-decoding.enabled", false);
user_pref("media.ffmpeg.vaapi.enabled", false);
