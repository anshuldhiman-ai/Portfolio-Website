'use client';

import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import BrandLogo from '../BrandLogos';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { useReducedMotion } from '../../hooks/useReducedMotion';

// Anthropic Claude Official SVG Path
const CLAUDE_SVG_STRING = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><path d="m50.228 170.321l50.357-28.257l.843-2.463l-.843-1.361h-2.462l-8.426-.518l-28.775-.778l-24.952-1.037l-24.175-1.296l-6.092-1.297L0 125.796l.583-3.759l5.12-3.434l7.324.648l16.202 1.101l24.304 1.685l17.629 1.037l26.118 2.722h4.148l.583-1.685l-1.426-1.037l-1.101-1.037l-25.147-17.045l-27.22-18.017l-14.258-10.37l-7.713-5.25l-3.888-4.925l-1.685-10.758l7-7.713l9.397.649l2.398.648l9.527 7.323l20.35 15.75L94.817 91.9l3.889 3.24l1.555-1.102l.195-.777l-1.75-2.917l-14.453-26.118l-15.425-26.572l-6.87-11.018l-1.814-6.61c-.648-2.723-1.102-4.991-1.102-7.778l7.972-10.823L71.42 0l10.63 1.426l4.472 3.888l6.61 15.101l10.694 23.786l16.591 32.34l4.861 9.592l2.592 8.879l.973 2.722h1.685v-1.556l1.36-18.211l2.528-22.36l2.463-28.776l.843-8.1l4.018-9.722l7.971-5.25l6.222 2.981l5.12 7.324l-.713 4.73l-3.046 19.768l-5.962 30.98l-3.889 20.739h2.268l2.593-2.593l10.499-13.934l17.628-22.036l7.778-8.749l9.073-9.657l5.833-4.601h11.018l8.1 12.055l-3.628 12.443l-11.342 14.388l-9.398 12.184l-13.48 18.147l-8.426 14.518l.778 1.166l2.01-.194l30.46-6.481l16.462-2.982l19.637-3.37l8.88 4.148l.971 4.213l-3.5 8.62l-20.998 5.184l-24.628 4.926l-36.682 8.685l-.454.324l.519.648l16.526 1.555l7.065.389h17.304l32.21 2.398l8.426 5.574l5.055 6.805l-.843 5.184l-12.962 6.611l-17.498-4.148l-40.83-9.721l-14-3.5h-1.944v1.167l11.666 11.406l21.387 19.314l26.767 24.887l1.36 6.157l-3.434 4.86l-3.63-.518l-23.526-17.693l-9.073-7.972l-20.545-17.304h-1.36v1.814l4.73 6.935l25.017 38.625l.843 6.092l-4.148 5.379l-4.796-.843l-18.795-26.637l-15.684-21.517l-1.102.778v1.62l1.685 10.434l3.694 22.878l1.426 10.823l.389 7.388l-2.463 6.027l-5.379 2.593l-6.027-2.723l-3.565-7.971l-5.638-34.933l-2.074-13.869h-1.555l-.584 1.555l-6.869 19.897l-13.416 38.822l-4.666 5.379l-6.028-1.556l-3.694-5.379l1.685-6.61l7.324-20.091l10.823-31.11l2.463-7.258l-.583-.973l-1.361.325l-20.934 16.331l-36.035 28.517l-8.49 2.916l-5.185-3.37l.454-6.61l4.86-4.667l25.471-19.508l21.323-16.786l-1.102-1.361z" fill="#D97757"/></svg>`;

interface AITool3DStageProps {
  toolId: string;
  brandColor?: string;
}

/**
 * 3D Real Extruded Claude Starburst Model
 */
function RealClaude3DModel({ color = '#D97757' }: { color?: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    try {
      const loader = new SVGLoader();
      const svgData = loader.parse(CLAUDE_SVG_STRING);
      const shapes: THREE.Shape[] = [];
      svgData.paths.forEach((path) => {
        shapes.push(...SVGLoader.createShapes(path));
      });
      const extrude = new THREE.ExtrudeGeometry(shapes, {
        depth: 12,
        bevelEnabled: true,
        bevelThickness: 3.5,
        bevelSize: 2.2,
        bevelSegments: 4,
        curveSegments: 12,
      });
      extrude.center();
      extrude.scale(0.018, -0.018, 0.018);
      return extrude;
    } catch {
      return new THREE.CylinderGeometry(1.2, 1.2, 0.25, 14);
    }
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.35;
      groupRef.current.rotation.x = Math.sin(t * 0.4) * 0.12;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.22;
      ringRef.current.rotation.x = Math.cos(t * 0.3) * 0.2;
    }
    if (haloRef.current) {
      haloRef.current.rotation.y = -t * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 3D Extruded Official Claude Starburst */}
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color={color}
          roughness={0.2}
          metalness={0.82}
          clearcoat={0.7}
          clearcoatRoughness={0.15}
        />
      </mesh>

      {/* Floating Terracotta Orbital Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.5, 0, 0]}>
        <torusGeometry args={[2.5, 0.028, 16, 64]} />
        <meshBasicMaterial color={color} transparent opacity={0.45} />
      </mesh>

      {/* Ambient Halo Ring */}
      <mesh ref={haloRef}>
        <ringGeometry args={[2.0, 2.05, 64]} />
        <meshBasicMaterial color="#ffedd5" transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/**
 * 3D Holographic Display Badge for Real Vector Brand Logos
 * Physically renders the genuine official SVG logo inside an interactive 3D crystal medallion
 */
function HolographicBrandBadge({ toolId, color }: { toolId: string; color: string }) {
  const meshRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(t * 0.5) * 0.28;
      meshRef.current.rotation.x = Math.cos(t * 0.4) * 0.12;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.2;
    }
  });

  return (
    <group ref={meshRef}>
      {/* 3D Glass / Metallic Medallion Slab */}
      <mesh>
        <cylinderGeometry args={[1.7, 1.7, 0.22, 48]} />
        <meshPhysicalMaterial
          color="#0f1117"
          roughness={0.12}
          metalness={0.88}
          clearcoat={0.85}
          clearcoatRoughness={0.1}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Glowing Outer Rim */}
      <mesh ref={ringRef}>
        <torusGeometry args={[1.74, 0.035, 16, 64]} />
        <meshBasicMaterial color={color} transparent opacity={0.75} />
      </mesh>

      {/* Embedded Real Official Brand Logo in 3D Space */}
      <Html
        transform
        distanceFactor={4.5}
        position={[0, 0, 0.13]}
        className="pointer-events-none select-none flex items-center justify-center"
      >
        <div className="flex h-28 w-28 items-center justify-center rounded-2xl bg-black/40 p-4 backdrop-blur-md border border-white/10 shadow-2xl">
          <BrandLogo id={toolId} size={72} />
        </div>
      </Html>
    </group>
  );
}

/**
 * Scene content with responsive lighting and float wrapper
 */
function SceneContent({ toolId, brandColor }: { toolId: string; brandColor?: string }) {
  const color = brandColor || '#D97757';

  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 6, 5]} intensity={1.8} color="#ffffff" />
      <pointLight position={[-4, -3, 3]} intensity={2.5} color={color} />
      <pointLight position={[3, -4, -3]} intensity={1.4} color="#ffffff" />

      <Float speed={1.8} rotationIntensity={0.25} floatIntensity={0.5}>
        {toolId === 'claude-code' ? (
          <group>
            <RealClaude3DModel color={color} />
            <Html
              transform
              distanceFactor={5.2}
              position={[0, -2.1, 0]}
              className="pointer-events-none select-none flex items-center justify-center"
            >
              <div className="flex items-center gap-2 rounded-xl bg-black/60 px-3.5 py-1.5 backdrop-blur-md border border-white/10 shadow-xl">
                <img src="/assets/ai-tools/claude.webp" alt="Claude" className="h-5 w-5 object-contain" />
                <span className="font-mono text-xs text-orange-300 font-semibold">Claude Code CLI</span>
              </div>
            </Html>
          </group>
        ) : (
          <HolographicBrandBadge toolId={toolId} color={color} />
        )}
      </Float>
    </>
  );
}

/**
 * High-performance 3D Stage for AI Tools
 */
export default function AITool3DStage({ toolId, brandColor }: AITool3DStageProps) {
  const webgl = useWebGLSupport();
  const reduced = useReducedMotion();

  if (!webgl || reduced) {
    return (
      <div className="relative flex h-full w-full items-center justify-center rounded-2xl bg-black/40 p-8">
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-white/20 bg-white/5 backdrop-blur-xl">
          <BrandLogo id={toolId} size={56} />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[300px] w-full overflow-hidden rounded-2xl">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <SceneContent toolId={toolId} brandColor={brandColor} />
        </Suspense>
      </Canvas>
    </div>
  );
}
