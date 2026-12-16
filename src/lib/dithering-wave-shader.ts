// Zero-dependency WebGL Bayer 8x8 ordered-dithering wave shader
// Matches DitheringShader (shape="wave", type="8x8", pxSize=3, speed=0.6)

const VERTEX_SHADER = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec3 u_colorBack;
uniform vec3 u_colorFront;
uniform float u_pxSize;
uniform float u_intensity;

// 8x8 Bayer ordered dithering threshold in [0, 1)
float bayer8x8(vec2 p) {
  vec2 c = mod(floor(p), 8.0);
  int x = int(c.x);
  int y = int(c.y);

  // Recursive 2x2 -> 4x4 -> 8x8 Bayer matrix via bit-interleaving
  float v = 0.0;
  float scale = 32.0;
  for (int i = 0; i < 3; i++) {
    int bx = x - (x / 2) * 2;
    int by = y - (y / 2) * 2;
    int q = bx * 2 + by;
    // Standard Bayer 2x2 order: (0,0)->0, (1,1)->1, (1,0)->2, (0,1)->3
    float cell = 0.0;
    if (bx == 0 && by == 0) cell = 0.0;
    else if (bx == 1 && by == 1) cell = 1.0;
    else if (bx == 1 && by == 0) cell = 2.0;
    else cell = 3.0;
    v += cell * scale;
    x /= 2;
    y /= 2;
    scale *= 0.25;
  }
  return (v + 0.5) / 64.0;
}

void main() {
  vec2 pixelCoord = floor(gl_FragCoord.xy / u_pxSize);
  vec2 uv = (pixelCoord * u_pxSize) / u_resolution;

  // Aspect-corrected coordinates
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

  float t = u_time;

  // Layered flowing wave field (shape="wave")
  float w1 = sin(p.x * 3.1 + t * 1.15 + sin(p.y * 2.4 - t * 0.65) * 0.9);
  float w2 = sin(p.x * 5.2 - p.y * 2.6 - t * 0.85) * 0.55;
  float w3 = cos((p.x * 1.9 + p.y * 3.4) + t * 0.55) * 0.45;

  // Diagonal wave ribbon envelope
  float ridge = sin((p.y * 3.8 + w1 * 0.55 + w2 * 0.35 + w3 * 0.25) * 1.65 - t * 0.45);
  float field = 0.5 + 0.5 * ridge;

  // Subtle spatial falloff so upper-left headline stays effortlessly legible
  float focusBias = smoothstep(-0.85, 0.75, p.x * 0.55 + p.y * 0.35);
  float shape = clamp(field * (0.58 + 0.42 * focusBias) * u_intensity, 0.0, 1.0);

  float threshold = bayer8x8(pixelCoord);
  float dither = step(threshold, shape);

  vec3 col = mix(u_colorBack, u_colorFront, dither);
  gl_FragColor = vec4(col, 1.0);
}
`;

interface Palette {
  back: [number, number, number];
  front: [number, number, number];
  intensity: number;
}

function getPalette(variant: 'hero' | 'contact'): Palette {
  const isLight = document.documentElement.dataset.theme === 'light';
  if (isLight) {
    // Alabaster lavender back + refined violet-lavender wave front
    return variant === 'contact'
      ? {
          back: [0.14, 0.095, 0.22],
          front: [0.46, 0.28, 0.76],
          intensity: 0.62,
        }
      : {
          back: [0.975, 0.968, 0.99],
          front: [0.72, 0.58, 0.94],
          intensity: 0.64,
        };
  }
  // Dark mode: Obsidian plum back + atmospheric violet wave front
  return variant === 'contact'
    ? {
        back: [0.09, 0.064, 0.138],
        front: [0.44, 0.25, 0.74],
        intensity: 0.62,
      }
    : {
        back: [0.078, 0.058, 0.115],
        front: [0.48, 0.28, 0.8],
        intensity: 0.68,
      };
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function mountDitheringWaveShader(host: HTMLElement): () => void {
  const canvas = host.querySelector('canvas');
  if (!canvas) return () => {};

  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
    preserveDrawingBuffer: false,
  });
  if (!gl) return () => {};

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vs || !fs) return () => {};

  const program = gl.createProgram();
  if (!program) return () => {};
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return () => {};
  }

  gl.useProgram(program);

  // Fullscreen triangle (3 vertices, cheaper than a 2-triangle quad)
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

  const posLoc = gl.getAttribLocation(program, 'a_position');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uResolution = gl.getUniformLocation(program, 'u_resolution');
  const uTime = gl.getUniformLocation(program, 'u_time');
  const uColorBack = gl.getUniformLocation(program, 'u_colorBack');
  const uColorFront = gl.getUniformLocation(program, 'u_colorFront');
  const uPxSize = gl.getUniformLocation(program, 'u_pxSize');
  const uIntensity = gl.getUniformLocation(program, 'u_intensity');

  const variant: 'hero' | 'contact' = host.dataset.variant === 'contact' ? 'contact' : 'hero';
  const pxSize = Number(host.dataset.pxSize ?? '3') || 3;
  const speed = Number(host.dataset.speed ?? '0.6') || 0.6;

  let palette = getPalette(variant);
  let width = 1;
  let height = 1;
  let dpr = 1;
  let rafId = 0;
  let isVisible = true;
  let elapsed = 0;
  let lastTs = 0;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const applyPalette = () => {
    palette = getPalette(variant);
    gl.uniform3fv(uColorBack, palette.back);
    gl.uniform3fv(uColorFront, palette.front);
    gl.uniform1f(uIntensity, palette.intensity);
  };

  const resize = () => {
    const rect = host.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = Math.max(1, Math.round(rect.width * dpr));
    height = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.uniform2f(uResolution, width, height);
    gl.uniform1f(uPxSize, pxSize * dpr);
  };

  const drawFrame = () => {
    gl.uniform1f(uTime, elapsed);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const stopLoop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const tick = (ts: number) => {
    rafId = 0;
    if (!isVisible || document.hidden || reducedMotion.matches) return;
    if (lastTs === 0) lastTs = ts;
    const dt = Math.min((ts - lastTs) * 0.001, 0.05);
    lastTs = ts;
    elapsed += dt * speed;
    drawFrame();
    rafId = requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (reducedMotion.matches) {
      stopLoop();
      drawFrame();
      return;
    }
    if (!isVisible || document.hidden || rafId) return;
    lastTs = 0;
    rafId = requestAnimationFrame(tick);
  };

  applyPalette();
  resize();
  drawFrame();
  startLoop();

  const ro = new ResizeObserver(() => {
    resize();
    drawFrame();
  });
  ro.observe(host);

  const io = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible) startLoop();
      else stopLoop();
    },
    { threshold: 0.01 },
  );
  io.observe(host);

  const mo = new MutationObserver(() => {
    applyPalette();
    drawFrame();
  });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  const onVisibility = () => {
    if (document.hidden) stopLoop();
    else startLoop();
  };
  document.addEventListener('visibilitychange', onVisibility);

  const onMotionChange = () => startLoop();
  reducedMotion.addEventListener('change', onMotionChange);

  return () => {
    stopLoop();
    ro.disconnect();
    io.disconnect();
    mo.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    reducedMotion.removeEventListener('change', onMotionChange);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
  };
}
