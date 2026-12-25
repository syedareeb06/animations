import { useEffect, useRef } from 'react';

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

function buildFragSrc(shader) {
  return `
precision highp float;
uniform vec2 size;
uniform float time;
uniform vec2 pointer;
uniform float amount;
uniform float grain;
uniform float detail;
float sat(float x) { return clamp(x, 0.0, 1.0); }
vec3 sat(vec3 x) { return clamp(x, 0.0, 1.0); }
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}
${shader}
void main() {
  vec2 uv = gl_FragCoord.xy / max(size, vec2(1.0));
  vec3 col = paint(uv);
  float n = hash(gl_FragCoord.xy + fract(time) * 97.0) - 0.5;
  col += n * grain * 0.06;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;
}

function compileShader(gl, type, source) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, source);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function useLightStage(shader, options = {}) {
  const ref = useRef(null);
  const optsRef = useRef(options);
  optsRef.current = options;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;

    let visible = true;
    let raf = 0;
    let gl = null;
    let program = null;
    let buffer = null;
    let startTime = performance.now();
    let pointer = [0, 0];
    let targetPointer = [0, 0];

    const applyFallback = () => {
      canvas.style.opacity = '1';
      canvas.style.background =
        'radial-gradient(circle at 30% 25%, rgba(251,146,60,0.45), transparent 55%), radial-gradient(circle at 75% 70%, rgba(56,189,248,0.4), transparent 60%), linear-gradient(135deg, #0f172a, #1e293b)';
    };

    try {
      gl = canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
      });
    } catch {
      gl = null;
    }

    if (!gl) {
      applyFallback();
      return undefined;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, buildFragSrc(shader));
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      applyFallback();
      return undefined;
    }

    program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      program = null;
      applyFallback();
      return undefined;
    }

    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    gl.useProgram(program);
    const posLoc = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uSize = gl.getUniformLocation(program, 'size');
    const uTime = gl.getUniformLocation(program, 'time');
    const uPointer = gl.getUniformLocation(program, 'pointer');
    const uAmount = gl.getUniformLocation(program, 'amount');
    const uGrain = gl.getUniformLocation(program, 'grain');
    const uDetail = gl.getUniformLocation(program, 'detail');

    const resize = () => {
      if (!canvas || !gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const drawFrame = (now) => {
      if (!gl || !program) return;
      const o = optsRef.current || {};
      const speed = typeof o.speed === 'number' ? o.speed : 1;
      const paused = Boolean(o.paused || o.reduced);
      const elapsed = paused ? 0.65 : ((now - startTime) / 1000) * speed;

      pointer[0] += (targetPointer[0] - pointer[0]) * 0.1;
      pointer[1] += (targetPointer[1] - pointer[1]) * 0.1;

      gl.useProgram(program);
      if (uSize) gl.uniform2f(uSize, canvas.width, canvas.height);
      if (uTime) gl.uniform1f(uTime, elapsed);
      if (uPointer) gl.uniform2f(uPointer, pointer[0], pointer[1]);
      if (uAmount) gl.uniform1f(uAmount, typeof o.amount === 'number' ? o.amount : 1);
      if (uGrain) gl.uniform1f(uGrain, typeof o.grain === 'number' ? o.grain : 0.2);
      if (uDetail) gl.uniform1f(uDetail, typeof o.detail === 'number' ? o.detail : 1);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      canvas.style.opacity = '1';
    };

    const loop = (now) => {
      if (visible) drawFrame(now);
      raf = requestAnimationFrame(loop);
    };

    const onPointerMove = (e) => {
      if (!optsRef.current?.interactive) return;
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      targetPointer = [
        ((e.clientX - r.left) / r.width) * 2 - 1,
        1 - ((e.clientY - r.top) / r.height) * 2,
      ];
    };
    const onPointerLeave = () => {
      targetPointer = [0, 0];
    };

    resize();
    drawFrame(performance.now());

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro) ro.observe(canvas);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver((entries) => {
            visible = Boolean(entries[0]?.isIntersecting);
          })
        : null;
    if (io) io.observe(canvas);

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      if (gl && buffer) gl.deleteBuffer(buffer);
      if (gl && program) gl.deleteProgram(program);
    };
  }, [shader]);

  return ref;
}
