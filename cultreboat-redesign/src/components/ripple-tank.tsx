"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Ripple Tank
 * A shallow tank of water with a tiled floor, run as a real wave equation.
 * Move across it and you leave a wake; click and you drop a stone; leave it
 * alone and the odd raindrop falls. The surface bends the floor's grid,
 * gathers light where the waves focus it and catches a highlight on each
 * crest — every ring starts exactly where it was made.
 */

type Props = {
  /** Deep water, shallow water, floor lines, highlight (hex). */
  colors?: [string, string, string, string];
  /** Light-on-dark (false) or dark-on-light (true) shading. */
  light?: boolean;
  /** Idle raindrops. */
  rain?: boolean;
  /** Display still water. Defaults to the OS reduced-motion preference. */
  reduced?: boolean;
  className?: string;
  children?: ReactNode;
};

const DEFAULT_COLORS: NonNullable<Props["colors"]> = [
  "#05070b", "#0f1724", "#2a3a52", "#cfe0ff",
];

// WebGL fills the canvas with one triangle. The fragment shader shades each pixel from nearby water heights.
const VERT = `attribute vec2 p; varying vec2 v; void main(){ v = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
varying vec2 v;
uniform sampler2D uH;
uniform vec2 uTex; // 1 / sim size
uniform vec2 uRes;
uniform vec3 uDeep, uShallow, uLine, uSpec;
uniform float uLight;

// Height is stored in 16 bits: luminance holds the high byte, alpha the low one.
float h(vec2 q) { vec4 t = texture2D(uH, q); return ((t.r * 65280.0 + t.a * 255.0) / 65535.0 - 0.5) / 0.35; }

void main() {
  vec2 q = vec2(v.x, 1.0 - v.y);
  float a = uRes.x / uRes.y;
  float c = h(q);
  float dx = h(q + vec2(uTex.x, 0.0)) - h(q - vec2(uTex.x, 0.0));
  float dy = h(q + vec2(0.0, uTex.y)) - h(q - vec2(0.0, uTex.y));
  float lap = h(q + vec2(uTex.x, 0.0)) + h(q - vec2(uTex.x, 0.0)) + h(q + vec2(0.0, uTex.y)) + h(q - vec2(0.0, uTex.y)) - 4.0 * c;
  vec3 n = normalize(vec3(-dx * 3.0, -dy * 3.0, 1.0));

  // Base water color
  vec3 col = mix(uDeep, uShallow, 0.35 + 0.35 * v.y);

  // Light focuses where the surface curves inward, and a highlight sits on each crest.
  float focus = clamp(-lap * 14.0, -0.6, 1.0);
  col += uSpec * focus * 0.22 * (1.0 - uLight * 0.5);
  float spec = pow(max(0.0, dot(n, normalize(vec3(-0.45, 0.55, 0.7)))), 24.0);
  col = mix(col, uSpec, spec * 0.55);
  col *= 1.0 - uLight * clamp(-c * 0.18, 0.0, 0.18);

  // Vignette and dither.
  col *= 1.0 - 0.6 * smoothstep(0.3, 1.4, length((v - 0.5) * vec2(a * 0.8, 1.0)));
  col += (fract(sin(dot(v * uRes, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0 * 2.0;
  gl_FragColor = vec4(col, 1.0);
}`;

// Tune the water here. Radius uses grid cells, rain timing uses milliseconds, and lower damping fades waves faster.
const DESKTOP_RIPPLE_CONFIG = {
  damping: 0.975,
  waveSpeed: 0.3,

  clickRadius: 2.6,
  clickStrength: 0.9,

  moveRadius: 1.6,
  moveMaxStrength: 0.12,
  moveBaseStrength: 0.04,
  moveSensitivity: 0.008,

  rainStrength: 0.50,
  rainRadius: 1.3,
  rainInterval: 500,
  rainRandomInterval: 500,

  initialStrength: 0.6,
};

// Override the desktop defaults for small or coarse-pointer layouts. Touch taps use these settings on hybrid devices too.
const MOBILE_RIPPLE_CONFIG = {
  ...DESKTOP_RIPPLE_CONFIG,
  damping: 0.968,
  clickRadius: 2.15,
  clickStrength: 0.22,
  rainStrength: 0.27,
  rainRadius: 0.9,
  rainInterval: 1000,
  rainRandomInterval: 850,
  initialStrength: 0.42,
};

const rgb = (hex: string) => {
  const n = parseInt(hex.replace("#", ""), 16);
  return [
    ((n >> 16) & 255) / 255,
    ((n >> 8) & 255) / 255,
    (n & 255) / 255,
  ] as const;
};

export function RippleTank({
  colors = DEFAULT_COLORS,
  light = false,
  rain = true,
  reduced,
  className = "",
  children,
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const isReduced = () => reduced ?? motion.matches;
    const mobile = matchMedia("(max-width: 760px), (pointer: coarse)");
    const getConfig = () => mobile.matches ? MOBILE_RIPPLE_CONFIG : DESKTOP_RIPPLE_CONFIG;
    const getTapConfig = (event: PointerEvent) =>
      event.pointerType === "touch" ? MOBILE_RIPPLE_CONFIG : getConfig();
    // Keep tap feedback available when WebGL cannot start or the shader fails to link.
    const fallback = () => {
      const rings = new Set<HTMLElement>();
      const onTap = (event: PointerEvent) => {
        if (isReduced()) return;
        const rect = host.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        if (x < 0 || x > rect.width || y < 0 || y > rect.height) return;
        const tap = getTapConfig(event);
        const size = 45 * tap.clickRadius / DESKTOP_RIPPLE_CONFIG.clickRadius;
        const ring = document.createElement("span");
        ring.setAttribute("aria-hidden", "true");
        ring.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${size}px;height:${size}px;border:1px solid ${colors[3]};border-radius:50%;pointer-events:none`;
        rings.add(ring);
        host.prepend(ring);
        ring.animate([
          { transform: "translate(-50%, -50%) scale(.1)", opacity: tap.clickStrength },
          { transform: "translate(-50%, -50%) scale(6)", opacity: 0 },
        ], { duration: 950, easing: "ease-out" }).onfinish = () => {
          rings.delete(ring);
          ring.remove();
        };
      };
      window.addEventListener("pointerdown", onTap, { passive: true });
      return () => {
        window.removeEventListener("pointerdown", onTap);
        rings.forEach((ring) => ring.remove());
      };
    };
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText =
      "position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none";
    host.prepend(canvas);
    const gl = canvas.getContext("webgl", {
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) {
      canvas.remove();
      return fallback();
    }

    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const vs = sh(gl.VERTEX_SHADER, VERT);
    const fs = sh(gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      canvas.remove();
      return fallback();
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    (["uDeep", "uShallow", "uLine", "uSpec"] as const).forEach((n, i) =>
      gl.uniform3f(u(n), ...rgb(colors[i])),
    );
    gl.uniform1f(u("uLight"), light ? 1 : 0);

    // The heightfield lives on the CPU and is uploaded as a smooth-filtered texture each frame.
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.uniform1i(u("uH"), 0);

    // Coarser simulation cells and a lower canvas resolution reduce the work on touch-first devices.
    const coarse = !matchMedia("(hover: hover) and (pointer: fine)").matches;
    const scale = Math.min(devicePixelRatio, coarse ? 0.75 : 1);
    const cellSize = coarse ? 7 : 5;
    let W = 0,
      H = 0;
    let cur = new Float32Array(0),
      prev = new Float32Array(0),
      bytes = new Uint8Array(0);
    let raf = 0,
      visible = true,
      lastRain = 0,
      lastStep = 0,
      lastFrame = 0;
    let lastPtr: { x: number; y: number } | null = null;

    // Size the canvas and simulation separately. Reset the height buffers only when grid dimensions change.
    const resize = () => {
      const cw = canvas.clientWidth,
        ch = canvas.clientHeight;
      const w = Math.max(1, Math.round(cw * scale)),
        h = Math.max(1, Math.round(ch * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      const nw = Math.max(8, Math.ceil(cw / cellSize)),
        nh = Math.max(8, Math.ceil(ch / cellSize));
      if (nw !== W || nh !== H) {
        W = nw;
        H = nh;
        cur = new Float32Array(W * H);
        prev = new Float32Array(W * H);
        bytes = new Uint8Array(W * H * 2);
        gl.uniform2f(u("uTex"), 1 / W, 1 / H);
      }
    };

    /** Push the surface down in a soft disc around a cell. */
    const drop = (cx: number, cy: number, r: number, amp: number) => {
      const R = Math.ceil(r * 2);
      for (
        let y = Math.max(1, Math.floor(cy - R));
        y < Math.min(H - 1, cy + R);
        y++
      )
        for (
          let x = Math.max(1, Math.floor(cx - R));
          x < Math.min(W - 1, cx + R);
          x++
        ) {
          const d2 = (x - cx) ** 2 + (y - cy) ** 2;
          cur[y * W + x] -= amp * Math.exp(-d2 / (r * r));
        }
    };

    // Verlet step of the wave equation with a 9-point Laplacian, which keeps rings round instead of square.
    const step = (waveSpeed: number, damping: number) => {
      for (let y = 1; y < H - 1; y++) {
        const row = y * W;
        for (let x = 1; x < W - 1; x++) {
          const i = row + x;
          const lap =
            (4 * (cur[i - 1] + cur[i + 1] + cur[i - W] + cur[i + W]) +
              cur[i - W - 1] +
              cur[i - W + 1] +
              cur[i + W - 1] +
              cur[i + W + 1] -
              20 * cur[i]) /
            6;
          prev[i] = (2 * cur[i] - prev[i] + waveSpeed * lap) * damping;
        }
      }
      const t = prev;
      prev = cur;
      cur = t;
    };

    // Pack each height into two bytes, then upload the grid as a texture for the fragment shader.
    const draw = () => {
      for (let i = 0; i < cur.length; i++) {
        const q = Math.round(
          Math.max(0, Math.min(1, 0.5 + cur[i] * 0.35)) * 65535,
        );
        bytes[i * 2] = q >> 8;
        bytes[i * 2 + 1] = q & 255;
      }
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.LUMINANCE_ALPHA,
        W,
        H,
        0,
        gl.LUMINANCE_ALPHA,
        gl.UNSIGNED_BYTE,
        bytes,
      );
      gl.uniform2f(u("uRes"), canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    // Limit drawing frequency, add ambient rain, and advance the physics at a fixed time step.
    const loop = (now: number) => {
      if (!visible || document.hidden || isReduced()) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(loop);
      if (now - lastFrame < (coarse ? 30 : 14)) return;
      lastFrame = now;
      const config = getConfig();
      if (rain && now - lastRain > config.rainInterval + Math.random() * config.rainRandomInterval) {
        lastRain = now;
        drop(
          2 + Math.random() * (W - 4),
          2 + Math.random() * (H - 4),
          config.rainRadius,
          config.rainStrength,
        );
      }
      // A fixed step rate, so the waves travel at the same speed on any display.
      if (!lastStep) lastStep = now;
      let n = 0;
      while (now - lastStep > 8 && n < 5) {
        step(config.waveSpeed, config.damping);
        lastStep += 8;
        n++;
      }
      if (n === 5) lastStep = now;
      draw();
    };
    const wake = () => {
      if (!isReduced() && !raf && visible && !document.hidden) {
        lastStep = 0;
        lastFrame = 0;
        raf = requestAnimationFrame(loop);
      }
    };

    // Translate viewport coordinates into simulation cells. The shared background stays fixed during scrolling.
    const cellAt = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const x = e.clientX - r.left,
        y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) return null;
      return { x: x / cellSize, y: y / cellSize };
    };
    // A wake along the pointer's path, stronger the faster you move.
    const onMove = (e: PointerEvent) => {
      if (isReduced() || !visible || e.pointerType === "touch") return;
      const c = cellAt(e);
      if (!c) {
        lastPtr = null;
        return;
      }
      if (lastPtr) {
        const dx = c.x - lastPtr.x,
          dy = c.y - lastPtr.y,
          len = Math.hypot(dx, dy);
        const steps = Math.min(12, Math.ceil(len / 1.5));
        const config = getConfig();
        const amp = Math.min(config.moveMaxStrength, config.moveBaseStrength + len * config.moveSensitivity);
        for (let s = 1; s <= steps; s++)
          drop(
            lastPtr.x + (dx * s) / steps,
            lastPtr.y + (dy * s) / steps,
            config.moveRadius,
            amp / Math.max(1, steps / 3),
          );
      }
      lastPtr = c;
    };
    // A click or tap creates one ripple. Touch movement is skipped so scrolling stays natural.
    const onDown = (e: PointerEvent) => {
      if (isReduced() || !visible) return;
      const c = cellAt(e);
      const tap = getTapConfig(e);
      if (c) drop(c.x, c.y, tap.clickRadius, tap.clickStrength);
    };

    // If reduced motion becomes active, stop the loop and redraw still water immediately.
    const syncMotion = () => {
      if (isReduced()) {
        cancelAnimationFrame(raf);
        raf = 0;
        lastPtr = null;
        cur.fill(0);
        prev.fill(0);
        draw();
      } else {
        wake();
      }
    };
    resize();
    const initial = getConfig();
    if (!isReduced()) drop(W * 0.72, H * 0.53, initial.clickRadius, initial.initialStrength);
    draw();
    // Observe visibility and size so the simulation can pause and adapt to viewport changes.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      wake();
    });
    io.observe(host);
    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(host);
    document.addEventListener("visibilitychange", wake);
    motion.addEventListener("change", syncMotion);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    wake();
    // Release the animation, input listeners, and GPU resources when the effect is cleaned up.
    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      io.disconnect();
      ro.disconnect();
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    };
  }, [colors, light, rain, reduced]);

  return (
    <div
      ref={hostRef}
      className={`ripple-tank ${className}`}
      style={{ backgroundImage: `linear-gradient(${colors[2]}42 1px, transparent 1px), linear-gradient(90deg, ${colors[2]}42 1px, transparent 1px), linear-gradient(${colors[1]}, ${colors[0]})` }}
    >
      {children && <div className="ripple-tank-content">{children}</div>}
    </div>
  );
}

export default RippleTank;
