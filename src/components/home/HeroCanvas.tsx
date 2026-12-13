"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Mesh, Program, Renderer, Texture, Triangle } from "ogl";
import { scrollState } from "@/lib/scroll";

const vertex = /* glsl */ `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

// Zwei sparsame Verzerrungen: Wellen wie in nasser Farbe um den Mauszeiger
// und eine leichte Wölbung, solange gescrollt wird.
const fragment = /* glsl */ `
  precision highp float;
  uniform sampler2D tMap;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uVelocity;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vec2 uv = vUv;
    vec2 toMouse = uv - uMouse;
    float dist = length(toMouse);
    float ring = sin(dist * 26.0 - uTime * 2.4) * smoothstep(0.42, 0.0, dist);
    uv += normalize(toMouse + 0.0001) * ring * 0.0065 * uHover;
    uv.y += sin(uv.x * 3.14159) * uVelocity * 0.035;
    gl_FragColor = texture2D(tMap, clamp(uv, 0.0, 1.0));
  }
`;

/**
 * Legt eine WebGL-Fläche über das Gemälde im Hero. Ohne WebGL oder bei
 * "Bewegung reduzieren" bleibt einfach das normale Bild darunter sichtbar.
 */
export default function HeroCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const frame = canvas?.parentElement;
    const image = frame?.querySelector("img");
    if (!canvas || !frame || !image) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let cleanup = () => {};

    const start = () => {
      if (disposed) return;
      let renderer: Renderer;
      try {
        renderer = new Renderer({
          canvas,
          alpha: true,
          dpr: Math.min(window.devicePixelRatio, 2),
        });
      } catch {
        return;
      }
      const { gl } = renderer;

      const texture = new Texture(gl, { generateMipmaps: false });
      texture.image = image;

      const uniforms = {
        tMap: { value: texture },
        uMouse: { value: [0.5, 0.5] },
        uHover: { value: 0 },
        uVelocity: { value: 0 },
        uTime: { value: 0 },
      };
      const mesh = new Mesh(gl, {
        geometry: new Triangle(gl),
        program: new Program(gl, { vertex, fragment, uniforms }),
      });

      let hoverTarget = 0;
      let inView = true;
      let needsFrame = true;

      const resize = () => {
        renderer.setSize(frame.clientWidth, frame.clientHeight);
        needsFrame = true;
      };
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(frame);
      resize();

      const viewObserver = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
      });
      viewObserver.observe(frame);

      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        const rect = frame.getBoundingClientRect();
        uniforms.uMouse.value = [
          (event.clientX - rect.left) / rect.width,
          1 - (event.clientY - rect.top) / rect.height,
        ];
        hoverTarget = 1;
      };
      const onLeave = () => {
        hoverTarget = 0;
      };
      frame.addEventListener("pointermove", onMove);
      frame.addEventListener("pointerleave", onLeave);

      const tick = (time: number) => {
        if (!inView) return;
        const velocityTarget = gsap.utils.clamp(
          -1,
          1,
          scrollState.velocity / 70
        );
        uniforms.uHover.value += (hoverTarget - uniforms.uHover.value) * 0.06;
        uniforms.uVelocity.value +=
          (velocityTarget - uniforms.uVelocity.value) * 0.1;

        const active =
          uniforms.uHover.value > 0.002 ||
          Math.abs(uniforms.uVelocity.value) > 0.002;
        if (!active && !needsFrame) return;

        uniforms.uTime.value = time;
        renderer.render({ scene: mesh });
        if (needsFrame) {
          needsFrame = false;
          canvas.style.opacity = "1";
        }
      };
      gsap.ticker.add(tick);

      cleanup = () => {
        gsap.ticker.remove(tick);
        resizeObserver.disconnect();
        viewObserver.disconnect();
        frame.removeEventListener("pointermove", onMove);
        frame.removeEventListener("pointerleave", onLeave);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      };
    };

    if (image.complete && image.naturalWidth > 0) {
      image.decode().then(start, start);
    } else {
      image.addEventListener("load", start, { once: true });
    }

    return () => {
      disposed = true;
      image.removeEventListener("load", start);
      cleanup();
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden />;
}
