"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const VERT = `
attribute vec2 position;
varying vec2 vUv;
void main(){
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`;

const FRAG = `precision highp float;
uniform float iTime;
uniform vec2 iResolution;
uniform vec2 rayPos;
uniform vec2 rayDir;
uniform vec3 raysColor;
uniform float raysSpeed;
uniform float lightSpread;
uniform float rayLength;
uniform float pulsating;
uniform float fadeDistance;
uniform float saturation;
uniform vec2 mousePos;
uniform float mouseInfluence;
uniform float noiseAmount;
uniform float distortion;
varying vec2 vUv;

float noise(vec2 st){
  return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
}

float rayStrength(vec2 raySource, vec2 rayRefDirection, vec2 coord,
                  float seedA, float seedB, float speed){
  vec2 sourceToCoord = coord - raySource;
  vec2 dirNorm = normalize(sourceToCoord);
  float cosAngle = dot(dirNorm, rayRefDirection);
  float distortedAngle = cosAngle + distortion * sin(iTime * 2.0 + length(sourceToCoord) * 0.01) * 0.2;
  float spreadFactor = pow(max(distortedAngle, 0.0), 1.0 / max(lightSpread, 0.001));
  float distance = length(sourceToCoord);
  float maxDistance = iResolution.x * rayLength;
  float lengthFalloff = clamp((maxDistance - distance) / maxDistance, 0.0, 1.0);
  float fadeFalloff = clamp((iResolution.x * fadeDistance - distance) / (iResolution.x * fadeDistance), 0.5, 1.0);
  float pulse = pulsating > 0.5 ? (0.8 + 0.2 * sin(iTime * speed * 3.0)) : 1.0;
  float baseStrength = clamp(
    (0.45 + 0.15 * sin(distortedAngle * seedA + iTime * speed)) +
    (0.3 + 0.2 * cos(-distortedAngle * seedB + iTime * speed)),
    0.0, 1.0
  );
  return baseStrength * lengthFalloff * fadeFalloff * spreadFactor * pulse;
}

void mainImage(out vec4 fragColor, in vec2 fragCoord){
  vec2 coord = vec2(fragCoord.x, iResolution.y - fragCoord.y);
  vec2 finalRayDir = rayDir;
  if (mouseInfluence > 0.0){
    vec2 mouseScreenPos = mousePos * iResolution.xy;
    vec2 mouseDirection = normalize(mouseScreenPos - rayPos);
    finalRayDir = normalize(mix(rayDir, mouseDirection, mouseInfluence));
  }
  vec4 rays1 = vec4(1.0) * rayStrength(rayPos, finalRayDir, coord, 36.2214, 21.11349, 1.5 * raysSpeed);
  vec4 rays2 = vec4(1.0) * rayStrength(rayPos, finalRayDir, coord, 22.3991, 18.0234, 1.1 * raysSpeed);
  fragColor = rays1 * 0.5 + rays2 * 0.4;
  if (noiseAmount > 0.0){
    float n = noise(coord * 0.01 + iTime * 0.1);
    fragColor.rgb *= (1.0 - noiseAmount + noiseAmount * n);
  }
  float brightness = 1.0 - (coord.y / iResolution.y);
  fragColor.x *= 0.1 + brightness * 0.8;
  fragColor.y *= 0.3 + brightness * 0.6;
  fragColor.z *= 0.5 + brightness * 0.5;
  if (saturation != 1.0){
    float gray = dot(fragColor.rgb, vec3(0.299, 0.587, 0.114));
    fragColor.rgb = mix(vec3(gray), fragColor.rgb, saturation);
  }
  fragColor.rgb *= raysColor;
}

void main(){
  vec4 color;
  mainImage(color, gl_FragCoord.xy);
  gl_FragColor = color;
}`;

function hexToRgb(hex: string): [number, number, number] {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return m
    ? [
        parseInt(m[1], 16) / 255,
        parseInt(m[2], 16) / 255,
        parseInt(m[3], 16) / 255,
      ]
    : [0, 0, 0];
}

function getAnchorAndDir(
  origin: string,
  w: number,
  h: number
): { anchor: [number, number]; dir: [number, number] } {
  const outside = 0.2;
  switch (origin) {
    case "top-left":
      return { anchor: [0, -outside * h], dir: [0, 1] };
    case "top-right":
      return { anchor: [w, -outside * h], dir: [0, 1] };
    default:
      return { anchor: [0.5 * w, -outside * h], dir: [0, 1] };
  }
}

interface LightRaysProps {
  className?: string;
  color?: string;
  speed?: number;
  spread?: number;
  length?: number;
  mouseInfluence?: number;
  origin?: string;
}

export function LightRays({
  className,
  color = "#000000",
  speed = 0.8,
  spread = 0.6,
  length = 2.5,
  mouseInfluence = 0.12,
  origin = "top-center",
}: LightRaysProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvas = document.createElement("canvas");
    canvas.style.cssText = "width:100%;height:100%;display:block";
    container.appendChild(canvas);

    const gl = (canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
    }) ||
      canvas.getContext("experimental-webgl", {
        alpha: true,
        antialias: true,
        premultipliedAlpha: false,
      })) as WebGLRenderingContext | null;
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;

    const program = gl.createProgram()!;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const posLoc = gl.getAttribLocation(program, "position");
    const uTimeLoc = gl.getUniformLocation(program, "iTime");
    const uResLoc = gl.getUniformLocation(program, "iResolution");
    const uRayPosLoc = gl.getUniformLocation(program, "rayPos");
    const uRayDirLoc = gl.getUniformLocation(program, "rayDir");
    const uRaysColorLoc = gl.getUniformLocation(program, "raysColor");
    const uRaysSpeedLoc = gl.getUniformLocation(program, "raysSpeed");
    const uLightSpreadLoc = gl.getUniformLocation(program, "lightSpread");
    const uRayLengthLoc = gl.getUniformLocation(program, "rayLength");
    const uPulsatingLoc = gl.getUniformLocation(program, "pulsating");
    const uFadeDistanceLoc = gl.getUniformLocation(program, "fadeDistance");
    const uSaturationLoc = gl.getUniformLocation(program, "saturation");
    const uMousePosLoc = gl.getUniformLocation(program, "mousePos");
    const uMouseInfluenceLoc = gl.getUniformLocation(program, "mouseInfluence");
    const uNoiseAmountLoc = gl.getUniformLocation(program, "noiseAmount");
    const uDistortionLoc = gl.getUniformLocation(program, "distortion");

    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    gl.clearColor(0, 0, 0, 0);
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    gl.uniform3fv(uRaysColorLoc, new Float32Array(hexToRgb(color)));
    gl.uniform1f(uRaysSpeedLoc, speed);
    gl.uniform1f(uLightSpreadLoc, spread);
    gl.uniform1f(uRayLengthLoc, length);
    gl.uniform1f(uPulsatingLoc, 0);
    gl.uniform1f(uFadeDistanceLoc, 1);
    gl.uniform1f(uSaturationLoc, 1.2);
    gl.uniform1f(uMouseInfluenceLoc, mouseInfluence);
    gl.uniform1f(uNoiseAmountLoc, 0);
    gl.uniform1f(uDistortionLoc, 0.15);

    const mouse = { x: 0.5, y: 0.5 };
    const smooth = { x: 0.5, y: 0.5 };
    let rayPos: [number, number] = [0, 0];
    let rayDir: [number, number] = [0, 1];

    const onMouse = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) / rect.width;
      mouse.y = (e.clientY - rect.top) / rect.height;
    };

    const updatePlacement = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(container.clientWidth * dpr));
      const h = Math.max(1, Math.floor(container.clientHeight * dpr));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      const ad = getAnchorAndDir(origin, w, h);
      rayPos = ad.anchor;
      rayDir = ad.dir;
    };

    updatePlacement();
    window.addEventListener("resize", updatePlacement);
    window.addEventListener("mousemove", onMouse);

    let raf = 0;
    const loop = (t: number) => {
      const s = 0.92;
      smooth.x = smooth.x * s + mouse.x * (1 - s);
      smooth.y = smooth.y * s + mouse.y * (1 - s);

      gl.uniform1f(uTimeLoc, t * 0.001);
      gl.uniform2fv(uResLoc, new Float32Array([canvas.width, canvas.height]));
      gl.uniform2fv(uRayPosLoc, new Float32Array(rayPos));
      gl.uniform2fv(uRayDirLoc, new Float32Array(rayDir));
      gl.uniform2fv(uMousePosLoc, new Float32Array([smooth.x, smooth.y]));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updatePlacement);
      window.removeEventListener("mousemove", onMouse);
      canvas.remove();
    };
  }, [color, speed, spread, length, mouseInfluence, origin]);

  return (
    <div
      ref={containerRef}
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    />
  );
}
