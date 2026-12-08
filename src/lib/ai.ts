// AI features. Models run locally in the browser:
//  • Background removal: ISNet-fp16 via @imgly/background-removal (ONNX, ~80MB first download, cached)
//  • Upscaling: ESRGAN-medium via UpscalerJS (2x/4x)
//  • Background generation: online Flux (Pollinations, no key) with a local procedural fallback
// Each has an offline fallback so the editor keeps working without network/API access.

import { PALETTES, rngFor } from './catalog';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
export async function srcToDataURL(src: string): Promise<string> {
  const img = await loadImage(src);
  const c = document.createElement('canvas');
  c.width = img.naturalWidth || img.width; c.height = img.naturalHeight || img.height;
  c.getContext('2d')!.drawImage(img, 0, 0);
  return c.toDataURL('image/png');
}
export const blobToDataURL = (blob: Blob) => new Promise<string>((res, rej) => {
  const r = new FileReader(); r.onload = () => res(r.result as string); r.onerror = rej; r.readAsDataURL(blob);
});

/* ---------- Procedural background generator (offline fallback) ---------- */
export function proceduralBackground(w: number, h: number, seedKey: string, paletteIndex?: number): string {
  const rng = rngFor(seedKey);
  const pal = PALETTES[paletteIndex ?? Math.floor(rng() * PALETTES.length)].colors;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d')!;
  const style = Math.floor(rng() * 5);
  ctx.fillStyle = pal[4]; ctx.fillRect(0, 0, w, h);
  if (style === 0) {
    // Flat blocks
    ctx.fillStyle = pal[0]; ctx.fillRect(0, 0, w * (0.35 + rng() * 0.3), h);
    ctx.fillStyle = pal[1]; ctx.beginPath(); ctx.arc(w * (0.3 + rng() * 0.5), h * (0.2 + rng() * 0.6), Math.min(w, h) * 0.22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = pal[2]; ctx.beginPath(); ctx.arc(w * rng(), h * rng(), Math.min(w, h) * 0.08, 0, Math.PI * 2); ctx.fill();
  } else if (style === 1) {
    // Horizontal bands
    let y = 0; let i = 0;
    while (y < h) { const bh = h * (0.1 + rng() * 0.25); ctx.fillStyle = pal[i % 4]; ctx.fillRect(0, y, w, bh + 1); y += bh; i++; }
  } else if (style === 2) {
    // Dot grid
    const step = Math.max(18, Math.min(w, h) * 0.09);
    for (let x = step / 2; x < w; x += step) for (let y = step / 2; y < h; y += step) {
      if (rng() < 0.25) continue;
      ctx.fillStyle = pal[Math.floor(rng() * 4)];
      ctx.beginPath(); ctx.arc(x, y, step * (0.16 + rng() * 0.16), 0, Math.PI * 2); ctx.fill();
    }
  } else if (style === 3) {
    // Scattered flat shapes
    for (let i = 0; i < 42; i++) {
      ctx.fillStyle = pal[Math.floor(rng() * 4)];
      ctx.globalAlpha = 0.55 + rng() * 0.45;
      const x = rng() * w, y = rng() * h, s = Math.min(w, h) * (0.02 + rng() * 0.09);
      ctx.save(); ctx.translate(x, y); ctx.rotate(rng() * Math.PI);
      if (rng() > 0.5) ctx.fillRect(-s, -s * 0.4, s * 2, s * 0.8);
      else { ctx.beginPath(); ctx.arc(0, 0, s, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  } else {
    // Arches and waves as flat bands
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = pal[i % 4];
      const yBase = h * (0.15 + i * 0.18); const amp = Math.min(w, h) * 0.05;
      ctx.beginPath(); ctx.moveTo(0, yBase);
      for (let x = 0; x <= w; x += w / 24) ctx.lineTo(x, yBase + Math.sin((x / w) * Math.PI * 2 + i) * amp);
      ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 0.82;
    }
    ctx.globalAlpha = 1;
  }
  return c.toDataURL('image/png');
}

export async function generateAiBackground(prompt: string, w: number, h: number): Promise<{ url: string; source: 'ai' | 'local' }> {
  const seed = Math.floor(Math.random() * 1e9);
  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt + ', high quality design background, no text')}`
    + `?width=${w}&height=${h}&seed=${seed}&nologo=true&model=flux`;
  try {
    await loadImage(url);
    return { url, source: 'ai' };
  } catch {
    return { url: proceduralBackground(w, h, prompt + seed), source: 'local' };
  }
}

/* ---------- Background removal: ISNet model, chroma fallback ---------- */
async function chromaRemove(dataUrl: string): Promise<string> {
  const img = await loadImage(dataUrl);
  const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
  const ctx = c.getContext('2d')!; ctx.drawImage(img, 0, 0);
  const d = ctx.getImageData(0, 0, c.width, c.height); const px = d.data;
  const corners = [[0, 0], [1, 0], [0, 1], [c.width - 1, c.height - 1]];
  let r = 0, g = 0, b = 0;
  for (const [x, y] of corners) { const i = (y * c.width + x) * 4; r += px[i] / 4; g += px[i + 1] / 4; b += px[i + 2] / 4; }
  for (let i = 0; i < px.length; i += 4) {
    const dist = Math.hypot(px[i] - r, px[i + 1] - g, px[i + 2] - b);
    if (dist < 42) px[i + 3] = 0; else if (dist < 90) px[i + 3] = Math.min(px[i + 3], ((dist - 42) / 48) * 255);
  }
  ctx.putImageData(d, 0, 0);
  return c.toDataURL('image/png');
}
export async function removeBackgroundAI(dataUrl: string): Promise<{ url: string; source: 'ai' | 'local' }> {
  try {
    const mod: any = await import('@imgly/background-removal');
    const img = await loadImage(dataUrl);
    const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
    c.getContext('2d')!.drawImage(img, 0, 0);
    const blob = await new Promise<Blob>((res) => c.toBlob((b) => res(b!), 'image/png'));
    const out: Blob = await mod.default(blob, { model: 'isnet_fp16', output: { format: 'image/png', quality: 1 } });
    return { url: await blobToDataURL(out), source: 'ai' };
  } catch {
    return { url: await chromaRemove(dataUrl), source: 'local' };
  }
}

/* ---------- Upscaling: ESRGAN-medium, canvas fallback ---------- */
async function canvasUpscale(dataUrl: string, scale: number): Promise<string> {
  const img = await loadImage(dataUrl);
  const w = Math.min(4096, img.naturalWidth * scale), h = Math.min(4096, img.naturalHeight * scale);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.filter = 'contrast(1.06) saturate(1.06)';
  ctx.drawImage(img, 0, 0, w, h);
  return c.toDataURL('image/png');
}
export async function upscaleAI(dataUrl: string, scale: 2 | 4): Promise<{ url: string; source: 'ai' | 'local' }> {
  try {
    const Upscaler: any = (await import('upscaler')).default;
    const modelMod: any = scale === 2 ? await import('@upscalerjs/esrgan-medium/2x') : await import('@upscalerjs/esrgan-medium/4x');
    const model = modelMod.default ?? modelMod;
    const upscaler = new Upscaler({ model });
    const out = await upscaler.upscale(dataUrl);
    return { url: typeof out === 'string' ? out : await srcToDataURL(out), source: 'ai' };
  } catch {
    return { url: await canvasUpscale(dataUrl, scale), source: 'local' };
  }
}
