import React, { useEffect, useRef, useState } from 'react';

interface WebGLCanvasProps {
  sectionMode: number; // 0 = Core (Hero), 1 = Neural Flow (Skills), 2 = Chronicle (Experience), 3 = Reach Out (Contact)
  warpFactor?: number;
  colorShift?: number;
  speedMultiplier?: number;
}

export const WebGLCanvas: React.FC<WebGLCanvasProps> = ({
  sectionMode,
  warpFactor = 1.0,
  colorShift = 0.0,
  speedMultiplier = 1.0,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [errorOccurred, setErrorOccurred] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      console.warn('WebGL not supported, falling back to Canvas 2D fallback');
      setErrorOccurred(true);
      return;
    }

    // Vertex Shader Source
    const vsSource = `#version 300 es
      in vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    // Fragment Shader Source with beautiful multi-mode domain warping and fractional brownian motion
    const fsSource = `#version 300 es
      precision highp float;
      out vec4 fragColor;

      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      uniform float u_time;
      uniform float u_scroll;
      uniform int u_mode;
      uniform float u_warp;
      uniform float u_color_shift;
      uniform float u_speed;

      // GLSL Simplex Noise 2D by Ashima Arts
      vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
      float snoise(vec2 v){
        const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                 -0.577350269189626, 0.024390243902439);
        vec2 i  = floor(v + dot(v, C.yy) );
        vec2 x0 = v -   i + dot(i, C.xx) ;
        vec2 i1;
        i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod(i, 289.0);
        vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
        + i.x + vec3(0.0, i1.x, 1.0 ));
        vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
          dot(x12.zw,x12.zw)), 0.0);
        m = m*m ;
        m = m*m ;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 a0 = x - floor(x + 0.5);
        vec3 col_shift = 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
        vec3 g;
        g.x  = a0.x  * x0.x  + h.x  * x0.y;
        g.yz = a0.yz * x12.xz + h.yz * x12.yw;
        return 130.0 * dot(m, g * col_shift);
      }

      // Fractional Brownian Motion
      float fbm(vec2 p) {
        float value = 0.0;
        float amplitude = 0.5;
        float frequency = 1.0;
        for (int i = 0; i < 4; i++) {
          value += amplitude * snoise(p * frequency);
          frequency *= 2.0;
          amplitude *= 0.5;
        }
        return value;
      }

      // Domain warping to create intricate marbling/neural structures
      float pattern(vec2 p, out vec2 v, out vec2 w) {
        v = vec2(fbm(p + vec2(0.0, 0.0)), fbm(p + vec2(5.2, 1.3)));
        w = vec2(fbm(p + 4.0*v + vec2(1.7, 9.2)), fbm(p + 4.0*v + vec2(8.3, 2.8)));
        return fbm(p + 4.0*w);
      }

      void main() {
        vec2 st = gl_FragCoord.xy / u_resolution.xy;
        st.x *= u_resolution.x / u_resolution.y;

        // Centered coordinates for orbs & localized radial effects
        vec2 centered_st = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / u_resolution.y;

        // Interactive parameters
        float time = u_time * 0.15 * u_speed;
        vec2 mouse = u_mouse / u_resolution.xy;

        vec2 v, w;
        float warp_factor = u_warp * 3.5;

        // Add slow movement to the noise coordinate space
        vec2 p = st * (3.0 - u_scroll * 1.2) + vec2(time * 0.1, time * 0.05);

        // Adjust coordinates according to the active mode
        if (u_mode == 0) {
          // MODE 0: VECTOR CORE — Hypnotic central vortex
          float r = length(centered_st);
          p += (centered_st / (r + 0.15)) * sin(r * 5.0 - time * 2.0) * 0.3 * u_warp;
        } else if (u_mode == 1) {
          // MODE 1: NEURAL FLOW — High-frequency electric lines
          p *= 2.0;
          p.x += mouse.x * 0.5;
          p.y += time * 0.3;
        } else if (u_mode == 2) {
          // MODE 2: CHRONICLE — Calm horizontal flow
          p.x += time * 0.2;
          p.y += u_scroll * 0.5;
        } else if (u_mode == 3) {
          // MODE 3: REACH OUT — Concentrated pulse towards the mouse position
          vec2 mouse_centered = (u_mouse - 0.5 * u_resolution) / u_resolution.y;
          float dist_to_mouse = length(centered_st - mouse_centered);
          p += (centered_st / (dist_to_mouse + 0.2)) * 0.5;
        }

        // Calculate domain warp value
        float n = pattern(p * 1.5, v, w);

        // Map colors inspired by a premium alabaster marble with subtle charcoal & rose ink flows
        vec3 paper_bg = vec3(0.97, 0.97, 0.98); // soft off-white
        vec3 charcoal_vein = vec3(0.88, 0.88, 0.90); // light slate/charcoal
        vec3 rose_tint = vec3(0.92, 0.80, 0.80); // soft rose minimalism
        vec3 crimson_laser = vec3(0.85, 0.10, 0.10); // subtle crimson accent

        // Shift spectrum based on user interactive uniform (e.g. shifts towards cool blue/teal tones)
        charcoal_vein = mix(charcoal_vein, vec3(0.80, 0.85, 0.88), u_color_shift);
        crimson_laser = mix(crimson_laser, vec3(0.10, 0.45, 0.80), u_color_shift);

        // Create fluid soft light marble gradient map
        vec3 color = mix(paper_bg, charcoal_vein, clamp(n * n * 2.8, 0.0, 1.0));
        color = mix(color, rose_tint, clamp(length(v) * 0.6, 0.0, 1.0));
        color = mix(color, vec3(1.0, 1.0, 1.0), clamp(w.x * w.x * 0.6, 0.0, 1.0));

        // Inject lightning-like veins based on the derivative fields
        float veins = smoothstep(0.1, 0.0, abs(w.y - w.x));
        color += veins * crimson_laser * 0.05 * warp_factor;

        // Vignette effect modified for light theme to be extremely subtle and high-end
        float uv_vignette = st.x * st.y * (1.0 - st.x) * (1.0 - st.y);
        uv_vignette = clamp(pow(16.0 * uv_vignette, 0.25), 0.0, 1.0);
        color = mix(color * 0.96, color, uv_vignette);

        // Add subtle film grain
        float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
        color += (grain - 0.5) * 0.012;

        // Final output with alpha blend
        fragColor = vec4(color, 1.0);
      }
    `;

    // Shader Helpers
    const compileShader = (source: string, type: number): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader compiler error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(vsSource, gl.VERTEX_SHADER);
    const fs = compileShader(fsSource, gl.FRAGMENT_SHADER);
    if (!vs || !fs) {
      setErrorOccurred(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Program linking error:', gl.getProgramInfoLog(program));
      setErrorOccurred(true);
      return;
    }

    gl.useProgram(program);

    // Quad geometry covering the full viewport
    const positionAttributeLocation = gl.getAttribLocation(program, 'position');
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    const positions = new Float32Array([
      -1.0, -1.0,
       1.0, -1.0,
      -1.0,  1.0,
      -1.0,  1.0,
       1.0, -1.0,
       1.0,  1.0,
    ]);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(positionAttributeLocation);
    gl.vertexAttribPointer(positionAttributeLocation, 2, gl.FLOAT, false, 0, 0);

    // Look up uniform locations
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uScroll = gl.getUniformLocation(program, 'u_scroll');
    const uMode = gl.getUniformLocation(program, 'u_mode');
    const uWarp = gl.getUniformLocation(program, 'u_warp');
    const uColorShift = gl.getUniformLocation(program, 'u_color_shift');
    const uSpeed = gl.getUniformLocation(program, 'u_speed');

    // Handle viewport resize
    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio, 2); // Cap pixel ratio at 2 for performance
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Setup mouse & scroll coordinates
    let mouseX = canvas.width / 2;
    let mouseY = canvas.height / 2;
    let targetMouseX = mouseX;
    let targetMouseY = mouseY;
    let scrollVal = 0;
    let targetScrollVal = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouseX = e.clientX * Math.min(window.devicePixelRatio, 2);
      targetMouseY = (window.innerHeight - e.clientY) * Math.min(window.devicePixelRatio, 2);
    };

    const onScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      targetScrollVal = totalHeight > 0 ? window.scrollY / totalHeight : 0;
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('scroll', onScroll);

    // Smooth interpolators
    let time = 0;
    let animationFrameId = 0;

    const render = () => {
      time += 0.05;

      // Smooth mouse and scroll transition
      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;
      scrollVal += (targetScrollVal - scrollVal) * 0.05;

      // Set uniforms
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouseX, mouseY);
      gl.uniform1f(uTime, time);
      gl.uniform1f(uScroll, scrollVal);
      gl.uniform1i(uMode, sectionMode);
      gl.uniform1f(uWarp, warpFactor);
      gl.uniform1f(uColorShift, colorShift);
      gl.uniform1f(uSpeed, speedMultiplier);

      // Draw billboard quad
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [sectionMode, warpFactor, colorShift, speedMultiplier]);

  // Fallback Canvas 2D particle/flow simulation if WebGL compiles fail
  useEffect(() => {
    if (!errorOccurred) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: { x: number; y: number; r: number; vx: number; vy: number; hue: number }[] = [];

    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Seed particles
    const particleCount = 120;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        hue: Math.random() * 20 + (sectionMode === 1 ? 200 : 0), // shift hues based on mode
      });
    }

    let mouseX = canvas.width / 2;
    let mouseY = canvas.height / 2;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId = 0;
    const renderFallback = () => {
      ctx.fillStyle = 'rgba(248, 248, 250, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw subtle grid
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.02)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      particles.forEach((p) => {
        // Move particles
        p.x += p.vx * speedMultiplier;
        p.y += p.vy * speedMultiplier;

        // Attract to mouse in mode 3
        if (sectionMode === 3) {
          const dx = mouseX - p.x;
          const dy = mouseY - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 200) {
            p.vx += (dx / dist) * 0.05;
            p.vy += (dy / dist) * 0.05;
          }
        }

        // Limit speed
        const speed = Math.hypot(p.vx, p.vy);
        if (speed > 3) {
          p.vx = (p.vx / speed) * 3;
          p.vy = (p.vy / speed) * 3;
        }

        // Boundary bounce
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        // Vary color based on mode
        let pColor = `rgba(180, 180, 185, 0.4)`;
        if (sectionMode === 1) {
          pColor = `rgba(79, 70, 229, 0.3)`; // indigo
        } else if (sectionMode === 2) {
          pColor = `rgba(204, 0, 0, 0.3)`; // crimson
        }
        ctx.fillStyle = pColor;
        ctx.fill();

        // Connect nearby particles
        particles.forEach((other) => {
          const d = Math.hypot(other.x - p.x, other.y - p.y);
          if (d < 80) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(0, 0, 0, ${0.04 * (1 - d / 80)})`;
            ctx.stroke();
          }
        });
      });

      animationFrameId = requestAnimationFrame(renderFallback);
    };

    renderFallback();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [errorOccurred, sectionMode, speedMultiplier]);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        style={{ filter: 'contrast(1.05) brightness(1.0)' }}
      />
      <div className="absolute inset-0 bg-radial from-transparent via-white/5 to-white/10 mix-blend-overlay pointer-events-none" />
    </div>
  );
};
