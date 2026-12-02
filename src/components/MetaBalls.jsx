import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../hooks'

const VERT = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`

// Metaball field: each ball contributes r² / d². Pixels above the threshold are "inside".
const FRAG = `
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uMouse;
uniform float uMouseActive;
uniform float uSpread;
uniform vec3 uColorA;
uniform vec3 uColorB;
const int COUNT = 7;

float hash(float n) { return fract(sin(n) * 43758.5453); }

void main() {
  float scale = min(uResolution.x, uResolution.y);
  vec2 p = (gl_FragCoord.xy - 0.5 * uResolution) / scale;
  float aspect = uResolution.x / uResolution.y;

  float field = 0.0;
  vec2 grad = vec2(0.0);
  for (int i = 0; i < COUNT; i++) {
    float fi = float(i);
    float speed = 0.12 + hash(fi + 1.0) * 0.18;
    float phase = hash(fi + 7.0) * 6.2831;
    // wide screens: cluster on the right of the headline; tall screens: across the top
    float wide = step(1.0, aspect);
    vec2 center = mix(vec2(0.12, 0.5 / aspect - 0.12), vec2(0.34 * aspect, 0.04), wide);
    vec2 amp = mix(vec2(0.42, 0.09), vec2(0.14 * aspect, 0.30), wide);
    amp *= 1.0 + uSpread * 1.6;
    vec2 c = center + vec2(
      sin(uTime * speed + phase) * amp.x + cos(uTime * speed * 0.7 + fi) * 0.04,
      cos(uTime * speed * 1.3 + phase * 1.7) * amp.y
    );
    float r = (0.05 + hash(fi + 3.0) * 0.065) * mix(0.85, 1.0, wide) * (1.0 - uSpread * 0.45);
    vec2 d = p - c;
    float dd = dot(d, d) + 1e-4;
    float f = r * r / dd;
    field += f;
    grad += -2.0 * f * d / dd;
  }

  // cursor ball
  vec2 m = (uMouse - 0.5 * uResolution) / scale;
  vec2 dm = p - m;
  float ddm = dot(dm, dm) + 1e-4;
  float fm = uMouseActive * 0.006 / ddm;
  field += fm;
  grad += -2.0 * fm * dm / ddm;

  // crisp, resolution-independent anti-aliased edge: distance ≈ (field - 1) / |∇field|
  float edge = clamp((field - 1.0) * scale / max(length(grad), 1e-3) + 0.5, 0.0, 1.0);
  if (edge <= 0.0) { gl_FragColor = vec4(0.0); return; }

  // fake lighting from the field gradient for a soft, glossy volume
  // grad(1/field) stays bounded inside each ball, giving a smooth dome-like normal
  vec2 g2 = grad / (field * field);
  vec3 n = normalize(vec3(-g2 * 0.075, 1.0));
  vec3 light = normalize(vec3(-0.45, 0.6, 0.75));
  float diff = clamp(dot(n, light), 0.0, 1.0);
  float spec = pow(clamp(dot(reflect(-light, n), vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 18.0);

  float g = clamp(p.y * 0.9 + 0.5, 0.0, 1.0);
  vec3 col = mix(uColorA, uColorB, g);
  col *= 0.78 + 0.3 * diff;
  col += spec * 0.28;

  gl_FragColor = vec4(col * edge, edge);
}
`

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

function compile(gl, type, src) {
  const s = gl.createShader(type)
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(s))
    return null
  }
  return s
}

/**
 * Full-bleed WebGL metaball field. Falls back to a CSS gradient blob (rendered by the parent)
 * when WebGL is unavailable; renders a single still frame under prefers-reduced-motion.
 */
export default function MetaBalls({ colorA = '#ff5b2e', colorB = '#ffb39a', onFail }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: true, alpha: true })
    if (!gl) {
      onFail?.()
      return
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERT)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) {
      onFail?.()
      return
    }
    const prog = gl.createProgram()
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'position')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const u = (name) => gl.getUniformLocation(prog, name)
    const uRes = u('uResolution')
    const uTime = u('uTime')
    const uMouse = u('uMouse')
    const uMouseActive = u('uMouseActive')
    const uSpread = u('uSpread')
    let spread = 0
    gl.uniform3fv(u('uColorA'), hexToRgb(colorA))
    gl.uniform3fv(u('uColorB'), hexToRgb(colorB))
    gl.clearColor(0, 0, 0, 0)

    const reduced = prefersReducedMotion()
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, active: 0, target: 0 }
    let raf = 0
    let visible = true
    const start = performance.now()

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas
      canvas.width = Math.max(1, Math.round(w * dpr))
      canvas.height = Math.max(1, Math.round(h * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
      if (reduced) draw(8)
    }

    const draw = (t) => {
      mouse.x += (mouse.tx - mouse.x) * 0.08
      mouse.y += (mouse.ty - mouse.y) * 0.08
      mouse.active += (mouse.target - mouse.active) * 0.06
      gl.uniform1f(uTime, t)
      gl.uniform2f(uMouse, mouse.x, mouse.y)
      gl.uniform1f(uMouseActive, mouse.active)
      const target = Math.min(1, window.scrollY / (window.innerHeight * 0.9))
      spread += (target - spread) * 0.08
      gl.uniform1f(uSpread, spread)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const loop = () => {
      raf = 0
      if (!visible) return
      draw((performance.now() - start) / 1000 + 8)
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.tx = (e.clientX - rect.left) * dpr
      mouse.ty = (rect.height - (e.clientY - rect.top)) * dpr
      if (mouse.target === 0) {
        mouse.x = mouse.tx
        mouse.y = mouse.ty
      }
      mouse.target = e.clientY > rect.top && e.clientY < rect.bottom ? 1 : 0
    }
    const onLeave = () => {
      mouse.target = 0
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    let io
    if (!reduced) {
      window.addEventListener('pointermove', onMove, { passive: true })
      document.addEventListener('pointerleave', onLeave)
      io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        if (visible && !raf) raf = requestAnimationFrame(loop)
      })
      io.observe(canvas)
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io?.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [colorA, colorB, onFail])

  return <canvas ref={canvasRef} className="metaballs" aria-hidden="true" />
}
