'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { SCENE_CONFIG } from '../../config/sceneConfig';
import { useTheme } from '../../context/ThemeContext';

interface NeuralCore3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

/**
 * 60 FPS Optimized 3D Geometric Artifact:
 * - Uses native WebGL MeshStandardMaterial (eliminates heavy FBO refraction overhead)
 * - Single-draw-call instanced particle field
 * - Smooth scroll damping and subtle mouse tracking
 */
export default function NeuralCore3D({ scrollProgressRef, mouseRef }: NeuralCore3DProps) {
  const { theme } = useTheme();
  const palette = theme === 'light' ? SCENE_CONFIG.palette.light : SCENE_CONFIG.palette.dark;

  const groupRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const wireMeshRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);

  const { camera, size } = useThree();
  const isMobile = size.width < 768;

  // Precompute 140 particles with Fibonacci sphere distribution (zero per-frame allocations)
  const particleCount = 140;
  const particleData = useMemo(() => {
    const data: { pos: [number, number, number]; scale: number }[] = [];
    for (let i = 0; i < particleCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.4 + (i % 5) * 0.4;
      data.push({
        pos: [
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi),
        ],
        scale: 0.016 + (i % 4) * 0.007,
      });
    }
    return data;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (!instancedRef.current) return;
    particleData.forEach((p, i) => {
      dummy.position.set(p.pos[0], p.pos[1], p.pos[2]);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      instancedRef.current!.setMatrixAt(i, dummy.matrix);
    });
    instancedRef.current.instanceMatrix.needsUpdate = true;
  }, [particleData, dummy]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scroll = scrollProgressRef.current;
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    // Camera dampening across sections
    const camX = isMobile ? 0 : Math.sin(scroll * Math.PI * 1.5) * 1.2 + mx * 0.35;
    const camY = Math.cos(scroll * Math.PI) * 0.4 + my * 0.25;
    const camZ = 7.2 + Math.sin(scroll * Math.PI) * 1.1;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, camX, 4, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, camY, 4, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, camZ, 4, delta);
    camera.lookAt(0, 0, 0);

    // Group position and rotation
    if (groupRef.current) {
      const targetX = isMobile ? 0 : THREE.MathUtils.lerp(1.95, -0.3, Math.min(scroll * 3, 1));
      const targetScale = isMobile ? 0.65 : THREE.MathUtils.lerp(1.0, 0.75, Math.sin(scroll * Math.PI * 0.8));

      groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, targetX + mx * 0.2, 5, delta);
      groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, -0.05 + my * 0.15, 5, delta);
      groupRef.current.scale.setScalar(THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 5, delta));

      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, mx * 0.35 + scroll * Math.PI, 4, delta);
      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, -my * 0.25, 4, delta);
    }

    // Rotations
    if (coreMeshRef.current) {
      coreMeshRef.current.rotation.x = t * 0.2 + scroll * 1.5;
      coreMeshRef.current.rotation.y = t * 0.28;
    }
    if (wireMeshRef.current) {
      wireMeshRef.current.rotation.x = -t * 0.15;
      wireMeshRef.current.rotation.y = t * 0.22;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.25;
    }
    if (instancedRef.current) {
      instancedRef.current.rotation.y = t * 0.05 + scroll * 0.5;
    }
  });

  return (
    <>
      <ambientLight intensity={theme === 'light' ? 0.85 : 0.5} />
      <directionalLight position={[4, 5, 4]} intensity={1.5} color={palette.keyLight} />
      <pointLight position={[-4, -3, 3]} intensity={1.6} color={palette.corePrimary} distance={14} />
      <pointLight position={[3, 3, -3]} intensity={1.2} color={palette.coreSecondary} distance={14} />

      <group ref={groupRef} position={[isMobile ? 0 : 1.95, 0, 0]}>
        <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.4}>
          {/* Main Geometric Core */}
          <mesh ref={coreMeshRef}>
            <icosahedronGeometry args={[1.1, 1]} />
            <meshStandardMaterial
              color={palette.corePrimary}
              roughness={0.15}
              metalness={0.88}
              wireframe={false}
            />
          </mesh>

          {/* Inner Glowing Nucleus */}
          <mesh>
            <octahedronGeometry args={[0.55, 0]} />
            <meshStandardMaterial
              color={palette.coreSecondary}
              emissive={palette.corePrimary}
              emissiveIntensity={theme === 'light' ? 0.6 : 1.4}
              roughness={0.2}
              metalness={0.9}
            />
          </mesh>

          {/* Wireframe Shell */}
          <mesh ref={wireMeshRef}>
            <icosahedronGeometry args={[1.42, 2]} />
            <meshBasicMaterial
              color={palette.corePrimary}
              wireframe
              transparent
              opacity={theme === 'light' ? 0.25 : 0.18}
            />
          </mesh>

          {/* Orbital Rings */}
          <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[1.78, 0.012, 16, 80]} />
            <meshStandardMaterial
              color={palette.corePrimary}
              emissive={palette.corePrimary}
              emissiveIntensity={0.8}
              roughness={0.3}
              metalness={0.8}
            />
          </mesh>

          <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
            <torusGeometry args={[2.08, 0.01, 16, 80]} />
            <meshStandardMaterial
              color={palette.coreSecondary}
              emissive={palette.coreSecondary}
              emissiveIntensity={0.6}
              roughness={0.3}
              metalness={0.8}
            />
          </mesh>
        </Float>

        <Sparkles
          count={28}
          scale={4.8}
          size={1.6}
          speed={0.3}
          opacity={theme === 'light' ? 0.4 : 0.6}
          color={palette.corePrimary}
        />
      </group>

      <instancedMesh ref={instancedRef} args={[undefined, undefined, particleCount]}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color={palette.coreSecondary}
          transparent
          opacity={theme === 'light' ? 0.3 : 0.45}
        />
      </instancedMesh>
    </>
  );
}
