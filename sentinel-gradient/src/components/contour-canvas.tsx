"use client";

import { Canvas, type RootState } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { Mesh, NoBlending, PlaneGeometry, ShaderMaterial, Vector2 } from "three";

const vertexShader = `void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`;

/** Builds the scene imperatively; renders on demand only (no running loop). */
function setupScene(state: RootState, frag: string, onPainted: () => void) {
  const uniforms = {
    uRes: { value: new Vector2(1, 1) },
    uMouse: { value: new Vector2(-1e5, -1e5) },
    uHover: { value: 0 },
    uLine: { value: 1 },
  };
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader: frag,
    uniforms,
    blending: NoBlending,
    depthTest: false,
    depthWrite: false,
  });
  const geometry = new PlaneGeometry(2, 2);
  const mesh = new Mesh(geometry, material);
  mesh.frustumCulled = false;
  const size = new Vector2();
  let painted = false;
  mesh.onBeforeRender = (renderer) => {
    renderer.getDrawingBufferSize(size);
    uniforms.uRes.value.copy(size);
    uniforms.uLine.value = renderer.getPixelRatio();
  };
  mesh.onAfterRender = () => {
    if (!painted) {
      painted = true;
      window.setTimeout(onPainted, 0);
    }
  };
  state.scene.add(mesh);

  const canvas = state.gl.domElement;
  const hero = canvas.closest("section") ?? document.body;
  let visible = true;
  let hovering = false;
  let target = 0;
  let raf = 0;
  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };
  // Eases uHover toward its target, then stops: no frames run at rest.
  const tick = () => {
    raf = 0;
    const h = uniforms.uHover.value;
    const next = h + (target - h) * 0.3;
    uniforms.uHover.value = Math.abs(target - next) < 0.01 ? target : next;
    state.invalidate();
    if (visible && uniforms.uHover.value !== target) raf = requestAnimationFrame(tick);
  };
  const kick = () => {
    if (!raf && visible && uniforms.uHover.value !== target) raf = requestAnimationFrame(tick);
  };
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const onMove = (e: PointerEvent) => {
    if (!visible) return;
    hovering = true;
    const rect = canvas.getBoundingClientRect();
    const dpr = state.gl.getPixelRatio();
    uniforms.uMouse.value.set((e.clientX - rect.left) * dpr, (e.clientY - rect.top) * dpr);
    target = 1;
    state.invalidate();
    kick();
  };
  const onLeave = () => {
    hovering = false;
    target = 0;
    kick();
  };
  if (fine) {
    hero.addEventListener("pointermove", onMove as EventListener, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
  }
  // Off-screen: no ticks and no invalidation until it returns.
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) state.invalidate();
    else stop();
  });
  io.observe(canvas);
  // Once the hero settles, drop any pending tick and render a single frame.
  const settleTarget = canvas.closest(".hero-home");
  const onSettle = () => {
    if (hovering) return;
    stop();
    uniforms.uHover.value = target;
    state.invalidate();
  };
  const mo = new MutationObserver(() => {
    if (settleTarget?.getAttribute("data-settled") === "true") {
      mo.disconnect();
      onSettle();
    }
  });
  if (settleTarget) {
    if (settleTarget.getAttribute("data-settled") === "true") onSettle();
    else mo.observe(settleTarget, { attributes: true, attributeFilter: ["data-settled"] });
  }
  state.invalidate();

  return () => {
    io.disconnect();
    mo.disconnect();
    stop();
    hero.removeEventListener("pointermove", onMove as EventListener);
    hero.removeEventListener("pointerleave", onLeave);
    state.scene.remove(mesh);
    geometry.dispose();
    material.dispose();
  };
}

export default function ContourCanvas({ frag, onPainted }: { frag: string; onPainted: () => void }) {
  const cleanup = useRef<(() => void) | null>(null);

  useEffect(() => {
    const ref = cleanup;
    return () => {
      ref.current?.();
    };
  }, []);

  return (
    <Canvas
      className="hero-field__canvas"
      style={{ pointerEvents: "none" }}
      frameloop="demand"
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true }}
      onCreated={(state) => {
        cleanup.current = setupScene(state, frag, onPainted);
      }}
    />
  );
}
