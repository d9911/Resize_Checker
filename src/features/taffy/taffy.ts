import './taffy.css';
import { find } from '../../shared/dom.ts';
import { isMotionReduced, onMotionChange } from '../../shared/motion.ts';
import fragmentSource from './taffy.frag?raw';

type Color = readonly [number, number, number];

const FRAME_MS = 1000 / 24;
const VERTEX_SOURCE = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
/** The picture is soft, so it is drawn smaller than the screen and enlarged. */
const QUALITY = 0.6;
const LOW_QUALITY = 0.35;
const SLOW_FRAME_MS = 20;
const SLOW_FRAMES = 12;

function compile(gl: WebGLRenderingContext): WebGLProgram | null {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX_SOURCE],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  if (!gl.isContextLost()) console.error(gl.getProgramInfoLog(program));
  return null;
}

/** Strands of pulled gum behind the first screen. Without WebGL the page keeps its plain colour. */
export function createTaffy() {
  const canvas = find<HTMLCanvasElement>('[data-taffy]');
  const state = { candy: [0, 0, 0] as Color, deep: [0, 0, 0] as Color, isDark: true, share: 0 };
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
  let program = gl && compile(gl);
  if (!gl || !program) return { paint: (): void => undefined };

  let uniforms: Record<string, WebGLUniformLocation | null> = {};
  let quality = devicePixelRatio > 1 ? QUALITY : 1;
  let slowFrames = 0;
  let isVisible = true;
  let frame = 0;
  let lastDraw = 0;
  let time = 20;

  function setUp(): void {
    if (!gl || !program) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    uniforms = Object.fromEntries(
      ['u_size', 'u_time', 'u_share', 'u_candy', 'u_deep', 'u_dark'].map(name => [name, program && gl.getUniformLocation(program, name)])
    );
  }

  function resize(): void {
    const scale = Math.min(devicePixelRatio, 2) * quality;
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
  }

  function draw(): void {
    if (!gl || gl.isContextLost()) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniforms['u_size'] ?? null, canvas.width, canvas.height);
    gl.uniform1f(uniforms['u_time'] ?? null, time);
    gl.uniform1f(uniforms['u_share'] ?? null, state.share);
    gl.uniform3f(uniforms['u_candy'] ?? null, ...state.candy);
    gl.uniform3f(uniforms['u_deep'] ?? null, ...state.deep);
    gl.uniform1f(uniforms['u_dark'] ?? null, state.isDark ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /** A weak device cannot keep the frame rate, so it gets a smaller picture. */
  function watchSpeed(late: number): void {
    slowFrames = late > SLOW_FRAME_MS ? slowFrames + 1 : 0;
    if (slowFrames < SLOW_FRAMES || quality === LOW_QUALITY) return;
    quality = LOW_QUALITY;
    resize();
  }

  function loop(now: number): void {
    frame = requestAnimationFrame(loop);
    const passed = now - lastDraw;
    if (passed < FRAME_MS - 2) return;
    if (passed < 1000) {
      watchSpeed(passed - FRAME_MS);
      time += Math.min(passed, 100) / 1000;
    }
    lastDraw = now;
    draw();
  }

  function update(): void {
    cancelAnimationFrame(frame);
    frame = 0;
    if (isVisible && !document.hidden && !isMotionReduced()) frame = requestAnimationFrame(loop);
    else draw();
  }

  setUp();
  new ResizeObserver(() => {
    resize();
    draw();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    isVisible = entry?.isIntersecting ?? true;
    update();
  }).observe(canvas);
  document.addEventListener('visibilitychange', update);
  onMotionChange(update);
  canvas.addEventListener('webglcontextlost', event => event.preventDefault());
  canvas.addEventListener('webglcontextrestored', () => {
    program = compile(gl);
    setUp();
    update();
  });

  return {
    /** Colours are given as 0–255 channels, the share says how far the gum is pulled. */
    paint(next: Partial<typeof state>): void {
      Object.assign(state, next);
      if (next.candy) state.candy = next.candy.map(channel => channel / 255) as unknown as Color;
      if (next.deep) state.deep = next.deep.map(channel => channel / 255) as unknown as Color;
      if (!frame) draw();
    },
  };
}
