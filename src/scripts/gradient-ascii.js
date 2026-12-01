/*
 * Gradient ASCII background, vanilla WebGL2 port of React Bits "Gradient ASCII"
 * https://reactbits.dev/backgrounds/gradient-ascii (DavidHDev/react-bits, MIT + Commons Clause).
 * Simplified: no halo/blur pass, no click effect, no depth of field, no gradient fill, no grain.
 * Single colour: the original colour ramp is reduced to one colour; the shape only drives glyph density/opacity.
 */
const MAX_TRAIL = 24;
const TRAIL_LIFE = 0.7;
const TRAIL_STEP = 0.015;
const INTRO_SECONDS = 2.4;
const ATLAS_CELL_W = 60;
const ATLAS_CELL_H = 100;
const FONT_SCALE = 0.78;
const SHAPES = { horizon: 0, pinch: 1, rise: 2, eclipse: 3 };

const VERTEX = `#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const COMMON = `
float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`;

// Field pass: shape intensity t in [0,1] -> colour (premultiplied) + aux (reveal, scramble).
const FIELD = `#version 300 es
precision highp float;
uniform float uAspect;
uniform float uTime;
uniform int uShape;
uniform vec3 uColor;
uniform float uScale;
uniform float uSoftness;
uniform float uFlow;
uniform vec4 uTrail[${MAX_TRAIL}];
uniform float uRadius;
uniform float uIntro;
in vec2 vUv;
layout(location = 0) out vec4 outColor;
layout(location = 1) out vec4 outAux;
${COMMON}
vec2 hash22(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy) * 2.0 - 1.0;
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(hash22(i), f);
  float b = dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
  return 0.5 + 0.5 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

vec3 horizon(vec2 p, float time, out float order) {
  float span = 0.5 * max(uAspect, 1.0);
  float x = p.x / span;
  float arch = -0.17 - 0.2 * x * x + 0.02 * sin(time * 0.6);
  float soft = mix(0.05, 0.22, uSoftness);
  float edge = p.y - arch;
  float rim = 0.38 * smoothstep(-soft, 0.42, edge);
  vec2 sun = vec2(0.08 * sin(time * 0.31) * span, 0.58);
  float spread = length((p - sun) / vec2(0.95 * span, 0.75));
  float sky = mix(0.55, 1.0, smoothstep(0.2, 0.95, spread));
  order = clamp(edge * 1.3, 0.0, 1.0);
  return vec3(rim, sky, smoothstep(0.18, 0.62, edge));
}

vec3 pinch(vec2 p, float time, out float order) {
  float span = 0.5 * max(uAspect, 0.75);
  float x = p.x / span;
  float sway = 0.02 * sin(x * 1.7 + time * 0.55);
  float breathe = 1.0 + 0.06 * sin(time * 0.8);
  float width = (0.13 + 0.22 * x * x) * breathe * mix(0.85, 1.2, uSoftness);
  float y = abs(p.y - sway) / width;
  float t = exp(-pow(y, 2.2)) * (0.42 + 0.58 * exp(-x * x * 1.8));
  order = clamp(abs(p.y - sway) * 2.4 + abs(x) * 0.3, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec3 rise(vec2 p, float time, out float order) {
  float wide = max(uAspect, 0.9);
  vec2 center = vec2(0.05 * sin(time * 0.45) * wide, -0.7);
  vec2 radius = vec2(0.82 * wide, 0.64 * (1.0 + 0.04 * sin(time * 0.8)));
  float d = length((p - center) / radius);
  float soft = mix(0.6, 1.15, uSoftness);
  float t = clamp(pow(clamp(1.0 - d, 0.0, 1.0), soft) * 1.35, 0.0, 1.0);
  order = clamp((d - 0.2) * 1.3, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec3 eclipse(vec2 p, float time, out float order) {
  float fit = min(1.0, uAspect * 1.25);
  float r = 0.23 * fit * (1.0 + 0.015 * sin(time * 0.9));
  float angle = atan(p.y, p.x);
  float rays = noise(vec2(cos(angle), sin(angle)) * 2.2 + time * 0.08) * 0.8 + 0.6;
  float d = length(p) - r;
  float reach = mix(0.07, 0.15, uSoftness) * rays * fit;
  float t = smoothstep(-0.006, 0.006 + 0.02 * uSoftness, d) * exp(-max(d, 0.0) / reach);
  order = clamp(d * 2.0, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  float time = uTime;
  vec2 q = p / uScale;
  vec2 warp = vec2(
    noise(q * 1.6 + vec2(0.0, time * 0.3)),
    noise(q * 1.6 + vec2(4.3, -time * 0.24))
  ) - 0.5;
  q += warp * uFlow * (uShape == 3 ? 0.04 : 0.18);
  float order = 0.0;
  vec3 shape;
  if (uShape == 0) shape = horizon(q, time, order);
  else if (uShape == 1) shape = pinch(q, time, order);
  else if (uShape == 2) shape = rise(q, time, order);
  else shape = eclipse(q, time, order);

  float reveal = clamp((uIntro * 1.45 - order) / 0.45, 0.0, 1.0);
  reveal = reveal * reveal * (3.0 - 2.0 * reveal);

  float scramble = 0.0;
  for (int i = 0; i < ${MAX_TRAIL}; i++) {
    vec4 point = uTrail[i];
    if (point.z <= 0.0) continue;
    vec2 d = p - point.xy;
    scramble = max(scramble, point.z * exp(-dot(d, d) / (uRadius * uRadius)));
  }
  vec2 t = clamp(shape.xy * mix(0.7, 1.0, reveal), 0.0, 1.0);
  float tt = mix(t.x, t.y, shape.z);
  float alpha = smoothstep(0.0, 0.38, tt) * reveal;
  outColor = vec4(uColor * alpha, alpha); // single colour: only the alpha varies
  outAux = vec4(reveal, scramble, 0.0, 1.0);
}`;

// Glyph pass: one atlas glyph per cell, picked by field brightness.
const GLYPHS = `#version 300 es
precision highp float;
uniform sampler2D uField;
uniform sampler2D uAux;
uniform sampler2D uAtlas;
uniform vec2 uResolution;
uniform vec2 uCell;
uniform vec2 uOffset;
uniform vec2 uAtlasGrid;
uniform float uCount;
uniform float uDensity;
uniform float uOpacity;
uniform float uFlicker;
uniform float uGlyphTime;
uniform float uLight;
in vec2 vUv;
out vec4 outColor;
${COMMON}
float sampleGlyph(float index, vec2 local, vec2 coord) {
  float column = mod(index, uAtlasGrid.x);
  float row = floor(index / uAtlasGrid.x);
  vec2 atlasUv = vec2((column + local.x) / uAtlasGrid.x, (row + 1.0 - local.y) / uAtlasGrid.y);
  vec2 continuous = coord / uAtlasGrid;
  return textureGrad(uAtlas, atlasUv, dFdx(continuous), dFdy(continuous)).a;
}

void main() {
  vec2 px = gl_FragCoord.xy;
  vec2 coord = (px - uOffset) / uCell;
  vec2 cell = floor(coord);
  vec2 local = coord - cell;
  vec2 uv = clamp(((cell + 0.5) * uCell + uOffset) / uResolution, vec2(0.0), vec2(1.0));
  vec4 field = texture(uField, uv);
  vec4 aux = texture(uAux, uv);
  float value = field.a;
  float pick = hash12(cell);
  float level = hash12(cell * 1.73 + 4.1);
  float tick = floor(uGlyphTime * 9.0 + level * 9.0);
  float wobble = (hash12(cell * 2.31 + tick * 17.7) - 0.5) * uFlicker * 0.4 + (level - 0.5) * 0.1;
  float tone = clamp(pow(value, 0.75) + wobble, 0.0, 1.0);
  float index = floor(tone * (uCount - 1.0) + 0.5);
  float decode = max(aux.g, 1.0 - aux.r);
  if (decode > 0.02) {
    float frame = floor(uGlyphTime * 20.0);
    if (hash12(cell * 3.7 + frame * 5.3) < decode * 1.25) index = 1.0 + floor(hash12(cell + frame * 1.37) * (uCount - 1.0));
  }
  float present = step(pick, uDensity * mix(1.0, 0.3 + tone * 1.1, 0.55));
  float cutoff = smoothstep(0.03, 0.1, value);
  float coverage = sampleGlyph(index, local, coord);
  float a = uOpacity * present * cutoff * coverage * mix(1.0, 0.35 + 0.65 * level, 0.55);
  vec3 rgb = field.a > 0.0 ? field.rgb / field.a : vec3(0.0);
  outColor = vec4(rgb * a, a); // premultiplied, one colour
}`;

const toRgb = (value) => {
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  probe.fillStyle = '#000000';
  probe.fillStyle = value;
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
};

const program = (gl, fragment) => {
  const p = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]]) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
  const uniforms = {};
  const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) {
    const name = gl.getActiveUniform(p, i).name.replace(/\[0\]$/, '');
    uniforms[name] = gl.getUniformLocation(p, name);
  }
  return { p, u: uniforms };
};

const makeTexture = (gl) => {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
};

const buildAtlas = (gl, characters, fontFamily) => {
  const list = [...new Set([...characters])];
  const columns = Math.min(16, list.length);
  const rows = Math.ceil(list.length / columns);
  const c = document.createElement('canvas');
  c.width = ATLAS_CELL_W * columns;
  c.height = ATLAS_CELL_H * rows;
  const ctx = c.getContext('2d');
  ctx.font = `300 ${Math.round(ATLAS_CELL_H * FONT_SCALE)}px ${fontFamily}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff';
  list.forEach((ch, i) => {
    ctx.fillText(ch, (i % columns) * ATLAS_CELL_W + ATLAS_CELL_W / 2, Math.floor(i / columns) * ATLAS_CELL_H + ATLAS_CELL_H / 2 + 3);
  });
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, c);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return { texture, count: list.length, grid: [columns, rows] };
};

export function mountGradientAscii(container, canvas, options = {}) {
  const o = {
    color: '#FFFFFF',
    opacity: 0.4,
    shape: 'horizon',
    characters: ' =+xX0S8#@',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
    cellSize: 18,
    density: 0.8,
    flicker: 0.2,
    softness: 0.5,
    scale: 1,
    flow: 0.5,
    speed: 1,
    scrambleRadius: 0.1,
    mouse: true,
    ...options,
  };
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
  if (!gl) return () => {};
  const field = program(gl, FIELD);
  const glyphs = program(gl, GLYPHS);
  if (!field || !glyphs) return () => {};

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vao = gl.createVertexArray();
  const atlas = buildAtlas(gl, o.characters, o.fontFamily);
  const fieldTex = [makeTexture(gl), makeTexture(gl)];
  const fbo = gl.createFramebuffer();
  const color = toRgb(o.color);
  const trailData = new Float32Array(MAX_TRAIL * 4);
  const trail = [];
  const view = { w: 1, h: 1, ratio: 1, fw: 1, fh: 1 };
  let time = 0, glyphTime = 0, intro = reduce ? 1 : 0, last = 0, raf = 0, visible = true, disposed = false;

  const draw = () => {
    gl.bindVertexArray(vao);
    gl.disable(gl.BLEND);
    // field pass (half resolution, two targets)
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
    gl.viewport(0, 0, view.fw, view.fh);
    gl.useProgram(field.p);
    const f = field.u;
    gl.uniform1f(f.uAspect, view.w / view.h);
    gl.uniform1f(f.uTime, time);
    gl.uniform1i(f.uShape, SHAPES[o.shape] ?? 0);
    gl.uniform3fv(f.uColor, color);
    gl.uniform1f(f.uScale, o.scale);
    gl.uniform1f(f.uSoftness, o.softness);
    gl.uniform1f(f.uFlow, o.flow);
    gl.uniform4fv(f.uTrail, trailData);
    gl.uniform1f(f.uRadius, o.scrambleRadius);
    gl.uniform1f(f.uIntro, intro);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    // glyph pass to the canvas
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(glyphs.p);
    const g = glyphs.u;
    const cellH = o.cellSize * view.ratio;
    const cellW = cellH * (ATLAS_CELL_W / ATLAS_CELL_H);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, fieldTex[0]);
    gl.uniform1i(g.uField, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, fieldTex[1]);
    gl.uniform1i(g.uAux, 1);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, atlas.texture);
    gl.uniform1i(g.uAtlas, 2);
    gl.uniform2f(g.uResolution, canvas.width, canvas.height);
    gl.uniform2f(g.uCell, cellW, cellH);
    gl.uniform2f(g.uOffset, (canvas.width - Math.ceil(canvas.width / cellW) * cellW) / 2, (canvas.height - Math.ceil(canvas.height / cellH) * cellH) / 2);
    gl.uniform2f(g.uAtlasGrid, atlas.grid[0], atlas.grid[1]);
    gl.uniform1f(g.uCount, atlas.count);
    gl.uniform1f(g.uDensity, o.density);
    gl.uniform1f(g.uOpacity, o.opacity);
    gl.uniform1f(g.uFlicker, reduce ? 0 : o.flicker);
    gl.uniform1f(g.uGlyphTime, glyphTime);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const resize = () => {
    view.w = Math.max(1, container.clientWidth);
    view.h = Math.max(1, container.clientHeight);
    view.ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(view.w * view.ratio));
    canvas.height = Math.max(1, Math.round(view.h * view.ratio));
    view.fw = Math.max(1, Math.round(canvas.width / 2));
    view.fh = Math.max(1, Math.round(canvas.height / 2));
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    fieldTex.forEach((t, i) => {
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, view.fw, view.fh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0);
    });
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    draw();
    wake();
  };

  const frame = (now) => {
    raf = 0;
    if (disposed || !visible || document.hidden) return;
    const dt = last ? Math.min(0.05, Math.max(0.001, (now - last) / 1000)) : 1 / 60;
    last = now;
    if (!reduce) {
      time += dt * o.speed * 0.5;
      glyphTime += dt * Math.max(o.speed, 0.15);
    }
    if (intro < 1) intro = Math.min(1, intro + dt / INTRO_SECONDS);
    trail.forEach((p) => { p.age += dt; });
    while (trail.length && trail[trail.length - 1].age > TRAIL_LIFE) trail.pop();
    for (let i = 0; i < MAX_TRAIL; i++) {
      const p = trail[i];
      if (!p) { trailData[i * 4 + 2] = 0; continue; }
      const k = 1 - p.age / TRAIL_LIFE;
      trailData.set([p.x, p.y, k * k, 0], i * 4);
    }
    draw();
    if (!reduce || intro < 1 || trail.length) raf = requestAnimationFrame(frame);
    else last = 0;
  };

  function wake() {
    if (!raf && !disposed && visible && !document.hidden) raf = requestAnimationFrame(frame);
  }

  // Listens on window because the wrapper is pointer-events-none.
  const onPointerMove = (e) => {
    if (!o.mouse || reduce) return;
    const r = container.getBoundingClientRect();
    const x = (e.clientX - r.left) / Math.max(1, r.width);
    const y = 1 - (e.clientY - r.top) / Math.max(1, r.height);
    if (x < 0 || x > 1 || y < 0 || y > 1) return;
    const px = (x - 0.5) * (r.width / Math.max(1, r.height));
    const py = y - 0.5;
    const head = trail[0];
    if (head && Math.hypot(px - head.x, py - head.y) < TRAIL_STEP) return;
    trail.unshift({ x: px, y: py, age: 0 });
    trail.length = Math.min(trail.length, MAX_TRAIL);
    wake();
  };
  const onVisibility = () => { last = 0; wake(); };

  const ro = new ResizeObserver(resize);
  ro.observe(container);
  const io = new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting);
    if (visible) { last = 0; wake(); }
  });
  io.observe(container);
  addEventListener('pointermove', onPointerMove, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  resize();

  return function stop() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    removeEventListener('pointermove', onPointerMove);
    document.removeEventListener('visibilitychange', onVisibility);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
}
