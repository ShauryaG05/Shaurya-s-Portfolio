import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'

const VERT_SHADER = `
  attribute vec3 aPos;
  attribute float aLum;
  attribute float aEdge;
  attribute float aLayer;
  attribute float aSeed;

  uniform float uTime;
  uniform float uRotX;
  uniform float uRotY;
  uniform float uPulse;
  uniform float uScanY;
  uniform float uAspect;
  uniform float uPointBase;
  uniform float uMode;
  uniform vec2 uMouse;
  uniform float uHover;

  varying float vLum;
  varying float vEdge;
  varying float vLayer;
  varying float vPulseBand;
  varying float vMouseGlow;
  varying float vGlitch;

  mat2 rot2(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    vec3 p = aPos;

    // Gentle vertical hover float
    p.y += sin(uTime * 1.4 + aSeed * 0.5) * 0.012;

    // Subtle horizontal holographic glitch slice during pulse
    float slice = sin(p.y * 28.0 + uTime * 22.0);
    float glitchAmt = uPulse * smoothstep(0.55, 0.95, abs(slice)) * 0.032;
    p.x += glitchAmt * sin(uTime * 40.0 + aSeed);

    // 3D rotation (yaw then pitch)
    p.xz = rot2(uRotY) * p.xz;
    p.yz = rot2(uRotX) * p.yz;

    // Projective mouse proximity ripple in 3D space
    vec2 approxNdc = vec2(p.x / max(0.5, uAspect), p.y);
    float distM = distance(approxNdc, uMouse);
    float mouseProx = smoothstep(0.42, 0.0, distM) * uHover;
    vec2 pushDir = normalize(approxNdc - uMouse + vec2(0.0001));
    p.xy += pushDir * mouseProx * 0.045;
    p.z += mouseProx * 0.14;

    // Rising holographic scan band
    float band = exp(-pow((aPos.y - uScanY) * 8.5, 2.0));
    float pulseBand = uPulse > 0.001 ? exp(-pow((aPos.y - mix(-0.95, 0.95, 1.0 - uPulse)) * 7.0, 2.0)) : 0.0;
    p.z += (band * 0.012 + pulseBand * 0.055);

    // Perspective projection
    float camDist = 2.65;
    float z = camDist - p.z;
    float scale = 1.68 / max(0.5, z);
    gl_Position = vec4((p.x * scale) / uAspect, p.y * scale, p.z * 0.2, 1.0);

    // Point sizing with depth attenuation & feature emphasis
    float sizeFactor = uMode > 0.5
      ? mix(0.6, 1.45, aEdge)
      : mix(0.68, 1.18, aLum);
    gl_PointSize = uPointBase * scale * sizeFactor * (1.0 + mouseProx * 0.45 + pulseBand * 0.5) * (aLayer > 0.5 ? 0.8 : 1.0);

    vLum = aLum;
    vEdge = aEdge;
    vLayer = aLayer;
    vPulseBand = max(band * 0.35, pulseBand);
    vMouseGlow = mouseProx;
    vGlitch = abs(glitchAmt) * 25.0;
  }
`

const FRAG_SHADER = `
  precision mediump float;

  uniform float uMode;
  uniform float uTime;

  varying float vLum;
  varying float vEdge;
  varying float vLayer;
  varying float vPulseBand;
  varying float vMouseGlow;
  varying float vGlitch;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp circular point core with soft halo
    float alpha = smoothstep(0.5, 0.08, d);

    vec3 deepCyan = vec3(0.14, 0.55, 0.96);
    vec3 brightCyan = vec3(0.38, 0.85, 1.0);
    vec3 iceWhite = vec3(0.95, 0.98, 1.0);

    vec3 col;
    float strength;

    if (uMode > 0.5) {
      // LiDAR Edge Scan mode
      col = mix(deepCyan, brightCyan, vEdge);
      col = mix(col, iceWhite, smoothstep(0.55, 1.0, vEdge + vPulseBand * 0.5));
      strength = mix(0.14, 0.95, vEdge);
    } else {
      // Portrait Hologram mode: preserves high-contrast halftone facial features
      col = mix(vec3(0.08, 0.36, 0.78), brightCyan, smoothstep(0.1, 0.72, vLum));
      col = mix(col, iceWhite, smoothstep(0.7, 1.0, vLum));
      col = mix(col, brightCyan, vEdge * 0.65);
      strength = mix(0.24, 0.96, vLum) + vEdge * 0.25;
    }

    // Back depth-lattice layer is subtler
    if (vLayer > 0.5) {
      col = mix(deepCyan, brightCyan, 0.4);
      strength *= 0.24;
    }

    // Interactive scan pulse & mouse highlight
    col = mix(col, iceWhite, clamp(vPulseBand * 0.65 + vMouseGlow * 0.55, 0.0, 0.85));
    // Subtle chromatic flicker on glitch
    col.r += vGlitch * 0.25;
    col.b += vGlitch * 0.15;

    float scanLines = 0.88 + 0.12 * sin(gl_FragCoord.y * 1.4 - uTime * 3.0);
    float finalAlpha = alpha * clamp(strength + vPulseBand * 0.4 + vMouseGlow * 0.35, 0.0, 1.0) * scanLines;

    gl_FragColor = vec4(col * finalAlpha, finalAlpha);
  }
`

const RING_VERT = `
  attribute vec3 aPos;
  attribute float aAlpha;

  uniform float uTime;
  uniform float uRotX;
  uniform float uRotY;
  uniform float uAspect;
  uniform float uPointBase;

  varying float vAlpha;

  mat2 rot2(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    vec3 p = aPos;
    p.xz = rot2(uRotY * 0.65 + uTime * 0.28) * p.xz;
    p.yz = rot2(uRotX * 0.45) * p.yz;

    float camDist = 2.65;
    float scale = 1.68 / max(0.5, camDist - p.z);
    gl_Position = vec4((p.x * scale) / uAspect, p.y * scale, 0.0, 1.0);
    gl_PointSize = uPointBase * 0.82 * scale;
    vAlpha = aAlpha;
  }
`

const RING_FRAG = `
  precision mediump float;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.05, d) * vAlpha;
    gl_FragColor = vec4(vec3(0.35, 0.82, 1.0) * a, a);
  }
`

function compileShader(gl, type, src) {
  const s = gl.createShader(type)
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s)
    return null
  }
  return s
}

function buildProgram(gl, vsSrc, fsSrc) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc)
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc)
  if (!vs || !fs) return null
  const prog = gl.createProgram()
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog)
    return null
  }
  return prog
}

function sampleAvatarGeometry(img) {
  const cols = 156
  const rows = Math.round(cols * (img.height / img.width))
  const off = document.createElement('canvas')
  off.width = cols
  off.height = rows
  const ctx = off.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(img, 0, 0, cols, rows)
  const data = ctx.getImageData(0, 0, cols, rows).data

  const positions = []
  const lums = []
  const edges = []
  const layers = []
  const seeds = []

  const alphaAt = (x, y) => {
    if (x < 0 || x >= cols || y < 0 || y >= rows) return 0
    return data[(y * cols + x) * 4 + 3] / 255
  }
  const lumAt = (x, y) => {
    if (x < 0 || x >= cols || y < 0 || y >= rows) return 0
    const idx = (y * cols + x) * 4
    return (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255
  }

  const aspect = cols / rows
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const a = alphaAt(x, y)
      if (a < 0.18) continue

      const lum = lumAt(x, y)
      // Edge magnitude across alpha silhouette & high-contrast features
      const da = Math.abs(a - alphaAt(x + 1, y)) + Math.abs(a - alphaAt(x - 1, y)) + Math.abs(a - alphaAt(x, y + 1)) + Math.abs(a - alphaAt(x, y - 1))
      const dl = Math.abs(lum - lumAt(x + 1, y)) + Math.abs(lum - lumAt(x, y + 1))
      const edge = Math.min(1, da * 0.85 + dl * 0.65)

      const nx = (x / (cols - 1)) * 2 - 1 // -1..1
      const ny = 1 - (y / (rows - 1)) * 2 // 1..-1
      const px = nx * 0.72 * aspect
      const py = ny * 0.72 - 0.04

      // Sculpted cylindrical head/shoulder depth + luminance relief
      const cylinder = Math.cos(Math.min(1.35, Math.abs(nx) * 1.25)) * 0.24
      const headBoost = Math.exp(-Math.pow((ny - 0.25) * 1.8, 2)) * 0.08
      const pz = cylinder + headBoost + lum * 0.07 - 0.08

      positions.push(px, py, pz)
      lums.push(lum)
      edges.push(edge)
      layers.push(0)
      seeds.push((x * 13.7 + y * 7.3) % 6.283)

      // Sparse back volumetric depth lattice for true 3D parallax
      if (x % 3 === 0 && y % 3 === 0) {
        positions.push(px, py, pz - 0.16)
        lums.push(lum * 0.6)
        edges.push(edge)
        layers.push(1)
        seeds.push((x * 5.1 + y * 11.3) % 6.283)
      }
    }
  }

  return {
    positions: new Float32Array(positions),
    lums: new Float32Array(lums),
    edges: new Float32Array(edges),
    layers: new Float32Array(layers),
    seeds: new Float32Array(seeds),
    count: positions.length / 3,
  }
}

function buildEmitterGeometry() {
  const pos = []
  const alpha = []
  const rings = [
    { r: 0.78, y: -0.74, pts: 120, a: 0.42 },
    { r: 0.56, y: -0.77, pts: 88, a: 0.3 },
    { r: 0.96, y: -0.71, pts: 72, a: 0.18 },
  ]
  for (const ring of rings) {
    for (let i = 0; i < ring.pts; i++) {
      const ang = (i / ring.pts) * Math.PI * 2
      pos.push(Math.cos(ang) * ring.r, ring.y, Math.sin(ang) * ring.r)
      alpha.push(ring.a)
    }
  }
  return {
    positions: new Float32Array(pos),
    alphas: new Float32Array(alpha),
    count: pos.length / 3,
  }
}

export function Hologram3D({ mode = 'hologram', pulseKey = 0, onTiltChange, onInteract }) {
  const reduce = useReducedMotion()
  const canvasRef = useRef(null)
  const [fallback, setFallback] = useState(false)
  const [dragging, setDragging] = useState(false)

  const stateRef = useRef({
    targetRotX: 0.06,
    targetRotY: 0.12,
    rotX: 0.06,
    rotY: 0.12,
    mouseX: 0,
    mouseY: 0,
    hover: 0,
    targetHover: 0,
    pulse: 0,
    mode: mode === 'scan' ? 1 : 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    dragYaw: 0,
    dragPitch: 0,
    movedDist: 0,
  })

  useEffect(() => {
    stateRef.current.mode = mode === 'scan' ? 1 : 0
  }, [mode])

  useEffect(() => {
    if (pulseKey > 0) stateRef.current.pulse = 1
  }, [pulseKey])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true })
    if (!gl) {
      setFallback(true)
      return
    }

    const mainProg = buildProgram(gl, VERT_SHADER, FRAG_SHADER)
    const ringProg = buildProgram(gl, RING_VERT, RING_FRAG)
    if (!mainProg || !ringProg) {
      setFallback(true)
      return
    }

    let disposed = false
    let raf = 0
    let avatarGeo = null
    const ringGeo = buildEmitterGeometry()

    // Create GPU buffers
    const posBuf = gl.createBuffer()
    const lumBuf = gl.createBuffer()
    const edgeBuf = gl.createBuffer()
    const layerBuf = gl.createBuffer()
    const seedBuf = gl.createBuffer()

    const ringPosBuf = gl.createBuffer()
    const ringAlphaBuf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, ringPosBuf)
    gl.bufferData(gl.ARRAY_BUFFER, ringGeo.positions, gl.STATIC_DRAW)
    gl.bindBuffer(gl.ARRAY_BUFFER, ringAlphaBuf)
    gl.bufferData(gl.ARRAY_BUFFER, ringGeo.alphas, gl.STATIC_DRAW)

    const img = new Image()
    img.src = '/avatar.png'
    img.onload = () => {
      if (disposed) return
      avatarGeo = sampleAvatarGeometry(img)

      gl.bindBuffer(gl.ARRAY_BUFFER, posBuf)
      gl.bufferData(gl.ARRAY_BUFFER, avatarGeo.positions, gl.STATIC_DRAW)
      gl.bindBuffer(gl.ARRAY_BUFFER, lumBuf)
      gl.bufferData(gl.ARRAY_BUFFER, avatarGeo.lums, gl.STATIC_DRAW)
      gl.bindBuffer(gl.ARRAY_BUFFER, edgeBuf)
      gl.bufferData(gl.ARRAY_BUFFER, avatarGeo.edges, gl.STATIC_DRAW)
      gl.bindBuffer(gl.ARRAY_BUFFER, layerBuf)
      gl.bufferData(gl.ARRAY_BUFFER, avatarGeo.layers, gl.STATIC_DRAW)
      gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf)
      gl.bufferData(gl.ARRAY_BUFFER, avatarGeo.seeds, gl.STATIC_DRAW)
    }
    img.onerror = () => {
      if (!disposed) setFallback(true)
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.max(1, Math.floor(rect.width * dpr))
      const h = Math.max(1, Math.floor(rect.height * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, canvas.width, canvas.height)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

    const mainLocs = {
      aPos: gl.getAttribLocation(mainProg, 'aPos'),
      aLum: gl.getAttribLocation(mainProg, 'aLum'),
      aEdge: gl.getAttribLocation(mainProg, 'aEdge'),
      aLayer: gl.getAttribLocation(mainProg, 'aLayer'),
      aSeed: gl.getAttribLocation(mainProg, 'aSeed'),
      uTime: gl.getUniformLocation(mainProg, 'uTime'),
      uRotX: gl.getUniformLocation(mainProg, 'uRotX'),
      uRotY: gl.getUniformLocation(mainProg, 'uRotY'),
      uPulse: gl.getUniformLocation(mainProg, 'uPulse'),
      uScanY: gl.getUniformLocation(mainProg, 'uScanY'),
      uAspect: gl.getUniformLocation(mainProg, 'uAspect'),
      uPointBase: gl.getUniformLocation(mainProg, 'uPointBase'),
      uMode: gl.getUniformLocation(mainProg, 'uMode'),
      uMouse: gl.getUniformLocation(mainProg, 'uMouse'),
      uHover: gl.getUniformLocation(mainProg, 'uHover'),
    }

    const ringLocs = {
      aPos: gl.getAttribLocation(ringProg, 'aPos'),
      aAlpha: gl.getAttribLocation(ringProg, 'aAlpha'),
      uTime: gl.getUniformLocation(ringProg, 'uTime'),
      uRotX: gl.getUniformLocation(ringProg, 'uRotX'),
      uRotY: gl.getUniformLocation(ringProg, 'uRotY'),
      uAspect: gl.getUniformLocation(ringProg, 'uAspect'),
      uPointBase: gl.getUniformLocation(ringProg, 'uPointBase'),
    }

    let lastTelemetry = 0
    const start = performance.now()

    const render = (now) => {
      if (disposed) return
      const t = reduce ? 0 : (now - start) * 0.001
      const s = stateRef.current

      // Smooth idle sway + pointer/drag target
      const idleYaw = reduce ? 0 : Math.sin(t * 0.7) * 0.16
      const idlePitch = reduce ? 0 : Math.cos(t * 0.5) * 0.045
      if (!s.dragging) {
        s.dragYaw *= 0.94
        s.dragPitch *= 0.94
      }
      const goalY = s.dragging ? s.dragYaw : idleYaw + s.targetRotY + s.dragYaw
      const goalX = s.dragging ? s.dragPitch : idlePitch + s.targetRotX + s.dragPitch

      s.rotX += (goalX - s.rotX) * 0.1
      s.rotY += (goalY - s.rotY) * 0.1
      s.hover += (s.targetHover - s.hover) * 0.12
      if (s.pulse > 0) s.pulse = Math.max(0, s.pulse - 0.018)

      if (onTiltChange && now - lastTelemetry > 85) {
        lastTelemetry = now
        onTiltChange({
          yaw: Math.round((s.rotY * 180) / Math.PI),
          pitch: Math.round((s.rotX * 180) / Math.PI),
        })
      }

      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)

      const aspect = canvas.width / Math.max(1, canvas.height)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const pointBase = Math.max(2.6, (canvas.height / 380) * 3.15 * (dpr > 1 ? 1.05 : 1.0))

      // Draw emitter rings
      gl.useProgram(ringProg)
      gl.uniform1f(ringLocs.uTime, t)
      gl.uniform1f(ringLocs.uRotX, s.rotX + 0.22)
      gl.uniform1f(ringLocs.uRotY, s.rotY)
      gl.uniform1f(ringLocs.uAspect, aspect)
      gl.uniform1f(ringLocs.uPointBase, pointBase)

      gl.bindBuffer(gl.ARRAY_BUFFER, ringPosBuf)
      gl.enableVertexAttribArray(ringLocs.aPos)
      gl.vertexAttribPointer(ringLocs.aPos, 3, gl.FLOAT, false, 0, 0)

      gl.bindBuffer(gl.ARRAY_BUFFER, ringAlphaBuf)
      gl.enableVertexAttribArray(ringLocs.aAlpha)
      gl.vertexAttribPointer(ringLocs.aAlpha, 1, gl.FLOAT, false, 0, 0)

      gl.drawArrays(gl.POINTS, 0, ringGeo.count)

      // Draw 3D portrait point cloud
      if (avatarGeo) {
        gl.useProgram(mainProg)
        const scanY = reduce ? -2 : ((t * 0.55) % 2.2) - 1.1
        gl.uniform1f(mainLocs.uTime, t)
        gl.uniform1f(mainLocs.uRotX, s.rotX)
        gl.uniform1f(mainLocs.uRotY, s.rotY)
        gl.uniform1f(mainLocs.uPulse, s.pulse)
        gl.uniform1f(mainLocs.uScanY, scanY)
        gl.uniform1f(mainLocs.uAspect, aspect)
        gl.uniform1f(mainLocs.uPointBase, pointBase)
        gl.uniform1f(mainLocs.uMode, s.mode)
        gl.uniform2f(mainLocs.uMouse, s.mouseX, s.mouseY)
        gl.uniform1f(mainLocs.uHover, s.hover)

        const bindAttr = (buf, loc, size) => {
          if (loc < 0) return
          gl.bindBuffer(gl.ARRAY_BUFFER, buf)
          gl.enableVertexAttribArray(loc)
          gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0)
        }
        bindAttr(posBuf, mainLocs.aPos, 3)
        bindAttr(lumBuf, mainLocs.aLum, 1)
        bindAttr(edgeBuf, mainLocs.aEdge, 1)
        bindAttr(layerBuf, mainLocs.aLayer, 1)
        bindAttr(seedBuf, mainLocs.aSeed, 1)

        gl.drawArrays(gl.POINTS, 0, avatarGeo.count)
      }

      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      ;[posBuf, lumBuf, edgeBuf, layerBuf, seedBuf, ringPosBuf, ringAlphaBuf].forEach((b) => gl.deleteBuffer(b))
      gl.deleteProgram(mainProg)
      gl.deleteProgram(ringProg)
    }
  }, [reduce, onTiltChange])

  const handlePointerDown = (e) => {
    const s = stateRef.current
    s.dragging = true
    s.lastX = e.clientX
    s.lastY = e.clientY
    s.movedDist = 0
    setDragging(true)
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
    const s = stateRef.current
    s.mouseX = nx
    s.mouseY = ny
    s.targetHover = 1
    s.targetRotY = nx * 0.38
    s.targetRotX = -ny * 0.22

    if (s.dragging) {
      const dx = e.clientX - s.lastX
      const dy = e.clientY - s.lastY
      s.movedDist += Math.hypot(dx, dy)
      s.dragYaw += dx * 0.012
      s.dragPitch = Math.max(-0.55, Math.min(0.55, s.dragPitch + dy * 0.009))
      s.lastX = e.clientX
      s.lastY = e.clientY
    }
  }

  const handlePointerUp = (e) => {
    const s = stateRef.current
    const wasTap = s.movedDist < 6
    s.dragging = false
    setDragging(false)
    e.currentTarget.releasePointerCapture?.(e.pointerId)
    if (wasTap) {
      s.pulse = 1
      onInteract?.()
    }
  }

  const handlePointerLeave = () => {
    const s = stateRef.current
    s.targetHover = 0
    s.targetRotX = 0.06
    s.targetRotY = 0.12
    s.dragging = false
    setDragging(false)
  }

  if (fallback) {
    return (
      <div
        onClick={() => onInteract?.()}
        className="relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden"
      >
        <img
          src="/avatar.png"
          alt="Shaurya Gupta hologram"
          className="h-[82%] w-auto select-none opacity-85 drop-shadow-[0_0_24px_rgba(56,189,248,0.55)]"
          style={{ filter: 'brightness(1.4) contrast(1.2) hue-rotate(175deg)' }}
        />
      </div>
    )
  }

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      aria-label="Interactive 3D hologram of Shaurya Gupta. Drag to rotate or click to send a signal pulse."
      className={`h-full w-full touch-none select-none ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
    />
  )
}
