'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useTheme } from '../../context/ThemeContext';

function SculptureMesh() {
  const { theme } = useTheme();
  const knotRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (knotRef.current) {
      knotRef.current.rotation.x = t * 0.25;
      knotRef.current.rotation.y = t * 0.35;
    }
    if (cageRef.current) {
      cageRef.current.rotation.x = -t * 0.15;
      cageRef.current.rotation.y = t * 0.2;
    }
  });

  const primary = theme === 'light' ? '#7c3aed' : '#a78bfa';
  const accent = theme === 'light' ? '#0891b2' : '#22d3ee';

  return (
    <>
      <ambientLight intensity={theme === 'light' ? 0.9 : 0.45} />
      <directionalLight position={[4, 5, 4]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-3, -3, 3]} intensity={1.4} color={accent} />

      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[0.92, 0.28, 128, 24]} />
          <MeshDistortMaterial
            color={primary}
            roughness={0.18}
            metalness={0.85}
            distort={0.22}
            speed={2.2}
          />
        </mesh>

        <mesh ref={cageRef}>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshBasicMaterial
            color={accent}
            wireframe
            transparent
            opacity={theme === 'light' ? 0.28 : 0.18}
          />
        </mesh>
      </Float>
    </>
  );
}

/**
 * Interactive 3D abstract neural sculpture for the About section.
 * Falls back gracefully to a static gradient emblem when WebGL is disabled.
 */
export default function AboutSculpture3D() {
  const webgl = useWebGLSupport();
  const reduced = useReducedMotion();

  if (!webgl || reduced) {
    return (
      <div className="relative flex h-64 w-full items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-purple-500/15 via-cyan-500/10 to-emerald-500/15">
        <div className="h-28 w-28 rounded-full bg-gradient-to-tr from-purple-400 via-cyan-300 to-emerald-300 opacity-75 blur-md" />
        <span className="absolute font-mono text-xs uppercase tracking-widest text-white/60">
          AI · CV · Systems
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02]">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.4], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <SculptureMesh />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300/75">
        Interactive Neural Topology
      </div>
    </div>
  );
}
