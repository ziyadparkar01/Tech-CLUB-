import { useEffect, useRef } from 'react';

interface ApeRippleBackgroundProps {
  accentColor?: string;
}

function hexToVec3(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0');
  const num = parseInt(full, 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

const VERT = `#version 300 es
in vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

// ApeChain-inspired concentric topographic contour ripple shader
const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform vec3 uColor;
out vec4 outColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);
  vec2 mouseOffset = (uMouse - 0.5) * 0.22;
  vec2 p = uv - mouseOffset;

  float dist = length(p);
  float angle = atan(p.y, p.x);

  // Topographic organic ripple displacement
  float wobble = noise(p * 3.2 + uTime * 0.14) * 0.11
               + sin(angle * 3.0 + uTime * 0.35) * 0.025
               + cos(angle * 5.0 - uTime * 0.22) * 0.014;

  float radial = (dist + wobble) * 18.0 - uTime * 0.65;
  float contour = abs(fract(radial) - 0.5);
  float line = 1.0 - smoothstep(0.015, 0.055, contour);

  // Secondary finer sub-contour
  float fine = 1.0 - smoothstep(0.01, 0.04, abs(fract(radial * 2.0 + 0.25) - 0.5));

  // Ambient center glow + outer vignette
  float glow = exp(-dist * 1.85);
  float fade = smoothstep(1.35, 0.15, dist);

  vec3 deepBase = mix(vec3(0.01, 0.015, 0.035), uColor * 0.22, glow * 0.9);
  vec3 lineCol = mix(uColor, vec3(0.54, 0.82, 1.0), 0.35);

  vec3 col = deepBase;
  col += lineCol * line * 0.26 * fade;
  col += uColor * fine * 0.08 * fade;
  col += uColor * glow * 0.14;

  outColor = vec4(col, 1.0);
}`;

export default function ApeRippleBackground({
  accentColor = '#0054FA',
}: ApeRippleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetColorRef = useRef<[number, number, number]>(hexToVec3(accentColor));

  useEffect(() => {
    targetColorRef.current = hexToVec3(accentColor);
  }, [accentColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.bindAttribLocation(prog, 0, 'aPos');
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return;
    }

    const buf = gl.createBuffer();
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uMouse = gl.getUniformLocation(prog, 'uMouse');
    const uColor = gl.getUniformLocation(prog, 'uColor');

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const currentColor: [number, number, number] = [...targetColorRef.current];
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(window.innerWidth * dpr));
      canvas.height = Math.max(1, Math.round(window.innerHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const onPointerMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / Math.max(1, window.innerWidth);
      mouse.ty = 1 - e.clientY / Math.max(1, window.innerHeight);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = reduced ? 0 : (now - start) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      const target = targetColorRef.current;
      currentColor[0] += (target[0] - currentColor[0]) * 0.05;
      currentColor[1] += (target[1] - currentColor[1]) * 0.05;
      currentColor[2] += (target[2] - currentColor[2]) * 0.05;

      gl.useProgram(prog);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform3f(uColor, currentColor[0], currentColor[1], currentColor[2]);

      gl.bindVertexArray(vao);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindVertexArray(null);

      if (!reduced) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      gl.deleteBuffer(buf);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen pointer-events-none"
    />
  );
}
