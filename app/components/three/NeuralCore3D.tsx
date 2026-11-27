'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { SCENE_CONFIG } from '../../config/sceneConfig';
import { useTheme } from '../../context/ThemeContext';

interface NeuralCore3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

/**
 * Scroll-driven, cursor-reactive 3D centerpiece:
 * - Refractive inner icosahedron + wireframe neural lattice
 * - Three counter-rotating orbital telemetry rings
 * - Instanced 3D particle field (single draw call for 60fps performance)
 */
export default function NeuralCore3D({ scrollProgressRef, mouseRef }: NeuralCore3DProps) {
  const { theme } = useTheme();
  const palette = theme === 'light' ? SCENE_CONFIG.palette.light : SCENE_CONFIG.palette.dark;

  const groupRef = useRef<THREE.Group>(null);
  const innerMeshRef = useRef<THREE.Mesh>(null);
  const wireMeshRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);

  const { camera, size } = useThree();
  const isMobile = size.width < 768;

  // Precompute deterministic particle transforms once (zero per-frame allocations)
  const particleData = useMemo(() => {
    const count = SCENE_CONFIG.particleCount;
    const data: { pos: [number, number, number]; scale: number; speed: number; phase: number }[] = [];
    for (let i = 0; i < count; i++) {
      // Fibonacci sphere distribution + radial variance for organic cloud
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.6 + (i % 7) * 0.45;
      data.push({
        pos: [
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi),
        ],
        scale: 0.015 + (i % 5) * 0.008,
        speed: 0.2 + (i % 4) * 0.1,
        phase: i * 0.37,
      });
    }
    return data;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const targetVec = useMemo(() => new THREE.Vector3(), []);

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
    const scroll = scrollProgressRef.current; // 0..1 across entire page
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    // 1. Scroll-driven camera storytelling across Hero -> About -> Projects -> Skills -> Contact
    const camX = isMobile ? 0 : Math.sin(scroll * Math.PI * 2) * 1.4 + mx * 0.45;
    const camY = Math.cos(scroll * Math.PI * 1.5) * 0.55 + my * 0.35;
    const camZ = 7.4 + Math.sin(scroll * Math.PI) * 1.3;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, camX, 4, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, camY, 4, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, camZ, 4, delta);
    camera.lookAt(0, 0, 0);

    // 2. Core group position & scale morphing with scroll
    if (groupRef.current) {
      // In Hero (scroll ~0), sit to the right on desktop; shift gently as user scrolls
      const targetX = isMobile ? 0 : THREE.MathUtils.lerp(2.05, -0.2, Math.min(scroll * 3.2, 1));
      const targetY = THREE.MathUtils.lerp(0.1, -0.15, scroll);
      const targetScale = isMobile
        ? 0.68
        : THREE.MathUtils.lerp(1.0, 0.72, Math.sin(scroll * Math.PI * 0.85));

      groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, targetX + mx * 0.25, 5, delta);
      groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, targetY + my * 0.2, 5, delta);
      const currentScale = THREE.MathUtils.damp(groupRef.current.scale.x, targetScale, 5, delta);
      groupRef.current.scale.setScalar(currentScale);

      // Subtle tilt following cursor
      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, mx * 0.4 + scroll * Math.PI * 1.5, 4, delta);
      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, -my * 0.3, 4, delta);
    }

    // 3. Continuous organic core & orbital ring rotation
    if (innerMeshRef.current) {
      innerMeshRef.current.rotation.x = t * 0.18 + scroll * 2.0;
      innerMeshRef.current.rotation.y = t * 0.26;
      const morph = 1 + Math.sin(t * 1.4) * 0.035;
      innerMeshRef.current.scale.setScalar(morph);
    }

    if (wireMeshRef.current) {
      wireMeshRef.current.rotation.x = -t * 0.12;
      wireMeshRef.current.rotation.y = t * 0.2 + scroll * 1.2;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.35;
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.15;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.28;
      ring2Ref.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.3) * 0.15;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = t * 0.22;
      ring3Ref.current.rotation.y = -t * 0.18;
    }

    // 4. Gently orbit instanced particle field
    if (instancedRef.current) {
      instancedRef.current.rotation.y = t * 0.04 + scroll * 0.6;
      instancedRef.current.rotation.x = Math.sin(t * 0.08) * 0.08;
    }
  });

  // Shared vector target to prevent unused warning
  void targetVec;

  return (
    <>
      <ambientLight intensity={palette.ambientIntensity} />
      <directionalLight position={[5, 6, 5]} intensity={1.6} color={palette.keyLight} />
      <pointLight position={[-5, -4, 3]} intensity={1.8} color={palette.corePrimary} distance={16} />
      <pointLight position={[4, 3, -4]} intensity={1.4} color={palette.coreSecondary} distance={16} />

      <group ref={groupRef} position={[isMobile ? 0 : 2.05, 0.1, 0]}>
        <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.45}>
          {/* Refractive Glass Core */}
          <mesh ref={innerMeshRef}>
            <icosahedronGeometry args={[1.15, 1]} />
            <MeshTransmissionMaterial
              backside
              samples={4}
              thickness={0.65}
              roughness={0.14}
              chromaticAberration={0.18}
              anisotropy={0.2}
              distortion={0.25}
              distortionScale={0.25}
              temporalDistortion={0.15}
              color={palette.corePrimary}
              attenuationColor={palette.coreSecondary}
              attenuationDistance={1.8}
            />
          </mesh>

          {/* Inner Glowing Nucleus */}
          <mesh>
            <octahedronGeometry args={[0.52, 0]} />
            <meshStandardMaterial
              color={palette.coreSecondary}
              emissive={palette.corePrimary}
              emissiveIntensity={theme === 'light' ? 0.9 : 1.8}
              roughness={0.2}
              metalness={0.85}
            />
          </mesh>

          {/* Neural Lattice Wireframe Shell */}
          <mesh ref={wireMeshRef}>
            <icosahedronGeometry args={[1.48, 2]} />
            <meshBasicMaterial
              color={palette.corePrimary}
              wireframe
              transparent
              opacity={theme === 'light' ? 0.22 : 0.16}
            />
          </mesh>

          {/* Orbital Telemetry Rings */}
          <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[1.85, 0.012, 16, 100]} />
            <meshStandardMaterial
              color={palette.corePrimary}
              emissive={palette.corePrimary}
              emissiveIntensity={0.8}
              roughness={0.3}
              metalness={0.8}
            />
          </mesh>

          <mesh ref={ring2Ref} rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
            <torusGeometry args={[2.15, 0.01, 16, 100]} />
            <meshStandardMaterial
              color={palette.coreSecondary}
              emissive={palette.coreSecondary}
              emissiveIntensity={0.7}
              roughness={0.3}
              metalness={0.8}
            />
          </mesh>

          <mesh ref={ring3Ref} rotation={[Math.PI / 2, -Math.PI / 6, 0]}>
            <torusGeometry args={[2.45, 0.008, 12, 96]} />
            <meshBasicMaterial
              color={palette.coreAccent}
              transparent
              opacity={theme === 'light' ? 0.45 : 0.35}
            />
          </mesh>
        </Float>

        {/* Subtle Drei Sparkles around core */}
        <Sparkles
          count={36}
          scale={5.2}
          size={1.8}
          speed={0.35}
          opacity={theme === 'light' ? 0.45 : 0.65}
          color={palette.corePrimary}
        />
      </group>

      {/* Instanced Ambient Particle Field (1 draw call) */}
      <instancedMesh ref={instancedRef} args={[undefined, undefined, SCENE_CONFIG.particleCount]}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color={palette.coreSecondary}
          transparent
          opacity={theme === 'light' ? 0.35 : 0.45}
        />
      </instancedMesh>
    </>
  );
}
