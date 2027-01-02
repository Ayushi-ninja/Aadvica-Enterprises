"use client";

import React, { Component, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { PrefabModel } from "./PrefabModel";
import { StaticFallback } from "./StaticFallback";
import { sceneState } from "@/lib/sceneState";

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <StaticFallback />;
    }
    return this.props.children;
  }
}

function shouldUseStaticFallback(): boolean {
  if (typeof window === "undefined") return false;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const lowCores =
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency <= 2;
  const devMem = (navigator as Navigator & { deviceMemory?: number })
    .deviceMemory;
  const lowMemory = typeof devMem === "number" && devMem <= 2;

  return reducedMotion || lowCores || lowMemory;
}

export function PersistentCanvas() {
  const [mounted, setMounted] = useState(false);
  const [useStatic, setUseStatic] = useState(false);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    setMounted(true);
    setUseStatic(shouldUseStaticFallback());

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setUseStatic(shouldUseStaticFallback());
    mq.addEventListener("change", onChange);

    const handlePointerMove = (e: PointerEvent) => {
      sceneState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      sceneState.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const updateActive = () => {
      if (document.hidden) {
        setIsActive(false);
        return;
      }
      const projectsEl = document.getElementById("projects");
      if (!projectsEl) {
        setIsActive(true);
        return;
      }
      const rect = projectsEl.getBoundingClientRect();
      setIsActive(rect.bottom > 0);
    };

    updateActive();
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    document.addEventListener("visibilitychange", updateActive);

    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
      document.removeEventListener("visibilitychange", updateActive);
    };
  }, []);

  if (!mounted || useStatic) {
    return <StaticFallback />;
  }

  return (
    <CanvasErrorBoundary>
      {/* Transparent z-10 canvas sits BETWEEN top headline (z-5) and bottom headline/UI (z-20) */}
      <div
        aria-hidden="true"
        style={{ pointerEvents: "none", touchAction: "pan-y" }}
        className={`fixed inset-0 z-10 pointer-events-none touch-pan-y transition-opacity duration-300 motion-reduce:transition-none ${
          isActive ? "opacity-100" : "opacity-0"
        }`}
      >
        <Canvas
          shadows
          frameloop={isActive ? "always" : "demand"}
          dpr={[1, 1.75]}
          style={{ pointerEvents: "none", touchAction: "pan-y" }}
          camera={{ position: [5.8, 4.1, 9.2], fov: 35, near: 0.1, far: 60 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
        >
          <ambientLight intensity={0.78} />
          <hemisphereLight
            args={["#ffffff", "#dce6f7", 0.95]}
            position={[0, 12, 0]}
          />
          <directionalLight
            position={[7, 11, 6]}
            intensity={1.35}
            color="#ffffff"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-near={1}
            shadow-camera-far={28}
            shadow-camera-left={-7}
            shadow-camera-right={7}
            shadow-camera-top={7}
            shadow-camera-bottom={-7}
            shadow-bias={-0.0004}
          />
          <directionalLight
            position={[-8, 5, -6]}
            intensity={0.55}
            color="#dbeafe"
          />

          <Environment resolution={128} frames={1}>
            <Lightformer
              form="rect"
              intensity={1.6}
              color="#ffffff"
              position={[0, 8, 2]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[18, 18, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.1}
              color="#e4eeff"
              position={[-10, 4, -4]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[10, 6, 1]}
            />
          </Environment>

          <PrefabModel />

          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.45, 0]}
            receiveShadow
          >
            <planeGeometry args={[45, 45]} />
            <shadowMaterial transparent opacity={0.08} color="#0a101d" />
          </mesh>
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
