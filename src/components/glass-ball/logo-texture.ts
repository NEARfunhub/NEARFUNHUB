import { CanvasTexture, SRGBColorSpace, Texture } from "three";

import { LOGO_URL } from "./constants";

let cachedLogo: Texture | null = null;
let loadStarted = false;
const listeners = new Set<(texture: Texture) => void>();

function createFallbackLogo(): CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#000000";
    ctx.font = "bold 280px Tinos, Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("N", size / 2, size / 2 + 12);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function processLogoImage(img: HTMLImageElement): CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return createFallbackLogo();

  ctx.clearRect(0, 0, size, size);
  const scale = 0.82 * Math.min(size / img.width, size / img.height);
  const w = img.width * scale;
  const h = img.height * scale;
  ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function notify(texture: Texture) {
  listeners.forEach((listener) => listener(texture));
}

function setCached(texture: Texture) {
  cachedLogo = texture;
  notify(texture);
}

export function getLogoTexture(): Texture {
  if (!cachedLogo) {
    cachedLogo = createFallbackLogo();
  }
  return cachedLogo;
}

export function subscribeLogoTexture(listener: (texture: Texture) => void) {
  listeners.add(listener);
  if (cachedLogo) listener(cachedLogo);
  return () => {
    listeners.delete(listener);
  };
}

export function preloadLogoTexture() {
  if (loadStarted || typeof window === "undefined") return;
  loadStarted = true;

  if (!cachedLogo) {
    cachedLogo = createFallbackLogo();
    notify(cachedLogo);
  }

  const img = new Image();
  img.onload = () => setCached(processLogoImage(img));
  img.onerror = () => {
    /* keep fallback */
  };
  img.src = LOGO_URL;
}
