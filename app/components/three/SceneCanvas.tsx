'use client';

import { Suspense, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import NeuralCore3D from './NeuralCore3D';
import { SCENE_CONFIG } from '../../config/sceneConfig';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Persistent full-viewport R3F Canvas layered behind page content.
 * Automatically falls back to the 2D NeuralBackground + CSS gradients
 * on low-power devices, missing WebGL, or prefers-reduced-motion.
 */
export default function SceneCanvas() {
  const webglSupported = useWebGLSupport();
  const reducedMotion = useReducedMotion();

  const scrollProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgressRef.current = scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  if (!webglSupported || reducedMotion) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 -z-[5] pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        dpr={SCENE_CONFIG.dprRange}
        camera={{ position: [0, 0, 7.5], fov: SCENE_CONFIG.cameraFov }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <Suspense fallback={null}>
          <NeuralCore3D scrollProgressRef={scrollProgressRef} mouseRef={mouseRef} />
        </Suspense>
      </Canvas>
    </div>
  );
}
