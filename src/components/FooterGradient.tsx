import { useEffect, useRef } from "react";

const VERT_SRC = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision highp float;
  uniform vec2 u_res;
  uniform float u_time;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float wave(float x, float t) {
    return 0.5
      + 0.24 * sin(x * 7.2 + t * 0.26)
      + 0.16 * sin(x * 13.7 - t * 0.19)
      + 0.10 * sin(x * 23.1 + t * 0.14);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_res;
    float x = uv.x;
    // WebGL y=0 is bottom, y=1 is top
    float y = 1.0 - uv.y;

    float cols = wave(x, u_time);
    float fineStripes = 0.5 + 0.5 * sin(x * 92.0 + sin(x * 18.0 - u_time * 0.15) * 1.6);
    float ridge = mix(cols, fineStripes, 0.16);

    // Subtle vertical light columns radiating up from bottom
    float colPull = (ridge - 0.5) * 0.22 * smoothstep(0.18, 0.92, y);
    float g = clamp(y + colPull, 0.0, 1.0);

    vec3 cTop    = vec3(0.027, 0.027, 0.102); // #07071a near-black
    vec3 cDeep   = vec3(0.055, 0.067, 0.220); // deep midnight indigo
    vec3 cBrand  = vec3(0.173, 0.275, 0.820); // #2c46d1 Castiel blue
    vec3 cViolet = vec3(0.322, 0.345, 0.949); // #5258f2 blue-violet
    vec3 cLav    = vec3(0.898, 0.902, 1.000); // pale lavender bottom

    vec3 color = mix(cTop, cDeep, smoothstep(0.00, 0.34, g));
    color = mix(color, cBrand, smoothstep(0.28, 0.62, g));
    color = mix(color, cViolet, smoothstep(0.50, 0.77, g));
    color = mix(color, cLav, smoothstep(0.72, 0.99, g));

    // Gentle vertical column glow shimmer across the lower half
    float bandGlow = smoothstep(0.28, 0.85, y) * (1.0 - smoothstep(0.92, 1.0, y));
    color += vec3(0.11, 0.12, 0.22) * (ridge - 0.45) * bandGlow * 0.55;

    // Subtle organic film grain
    float grain = (hash(gl_FragCoord.xy + fract(u_time * 0.37) * 100.0) - 0.5) * 0.045;
    color = clamp(color + grain, 0.0, 1.0);

    gl_FragColor = vec4(color, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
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

export function FooterGradient() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      canvas.getContext("webgl", { alpha: false, antialias: false, preserveDrawingBuffer: false }) ||
      canvas.getContext("experimental-webgl");
    if (!gl || !(gl instanceof WebGLRenderingContext)) return;

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    gl.useProgram(program);

    const posLoc = gl.getAttribLocation(program, "a_pos");
    const resLoc = gl.getUniformLocation(program, "u_res");
    const timeLoc = gl.getUniformLocation(program, "u_time");

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(parent.clientWidth * dpr));
      const h = Math.max(1, Math.floor(parent.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    const start = performance.now();

    const renderFrame = (now: number) => {
      resize();
      const elapsed = reduceMotion ? 0 : (now - start) / 1000;
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(start);

    const onResize = () => {
      resize();
      if (reduceMotion) renderFrame(start);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
    />
  );
}
