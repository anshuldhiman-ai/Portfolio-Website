'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function CharacterModel() {
  const { scene } = useGLTF('/models/character.glb');
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    // Smooth breathing and gentle tracking
    const mouseX = state.mouse.x * 0.35;
    const mouseY = state.mouse.y * 0.2;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouseX, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouseY * 0.5, 0.05);
    groupRef.current.position.y = -2.2 + Math.sin(t * 1.5) * 0.05;
  });

  return (
    <group ref={groupRef} position={[0, -2.2, 0]} scale={[1.8, 1.8, 1.8]}>
      <primitive object={scene} />
    </group>
  );
}

function FallbackEmblem() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.x = t * 0.3;
      meshRef.current.rotation.y = t * 0.4;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <octahedronGeometry args={[1.6, 2]} />
        <meshPhysicalMaterial
          color="#38bdf8"
          roughness={0.15}
          metalness={0.88}
          clearcoat={0.8}
        />
      </mesh>
      <mesh scale={1.2}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color="#a78bfa" wireframe transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export default function MoncyCharacter3D() {
  const webgl = useWebGLSupport();
  const reduced = useReducedMotion();

  if (!webgl || reduced) {
    return (
      <div className="relative flex h-full min-h-[420px] w-full items-center justify-center">
        <div className="relative h-64 w-64 rounded-full border border-cyan-400/20 bg-gradient-to-tr from-purple-500/10 via-cyan-500/15 to-emerald-500/10 backdrop-blur-2xl flex items-center justify-center">
          <div className="h-36 w-36 rounded-full bg-cyan-400/20 blur-2xl animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-cyan-300">
            Anshul Dhiman · AI
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[420px] w-full overflow-hidden">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.5], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 8, 5]} intensity={2.2} color="#ffffff" />
        <pointLight position={[-4, -2, 4]} intensity={2.8} color="#38bdf8" />
        <pointLight position={[4, -3, -2]} intensity={2.0} color="#a78bfa" />

        <Suspense fallback={<FallbackEmblem />}>
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
            <CharacterModel />
          </Float>
        </Suspense>
      </Canvas>
    </div>
  );
}

// Preload character GLB for instantaneous rendering
useGLTF.preload('/models/character.glb');
