"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 350;

// Gold accent color: #C9A84C → rgb(0.788, 0.659, 0.298)
const GOLD_VEC3 = new THREE.Color(0xc9a84c);

const vertexShader = `
  attribute float aSize;
  attribute float aAlpha;
  uniform float uTime;
  uniform vec2 uMouse;
  varying float vAlpha;
  varying float vDist;

  void main() {
    vAlpha = aAlpha;
    vec3 pos = position;

    // Gentle sine-wave float — GPU only, no JS per-frame
    pos.y += sin(uTime * 0.45 + position.x * 1.8 + position.z) * 0.18;
    pos.x += cos(uTime * 0.35 + position.z * 1.6) * 0.12;

    // Subtle mouse parallax — normalised -1..1 → world units
    vec2 m = (uMouse - 0.5) * 2.0;
    pos.x += m.x * (0.3 / max(1.0, -pos.z + 2.0));
    pos.y -= m.y * (0.2 / max(1.0, -pos.z + 2.0));

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * (380.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
    vDist = -mvPosition.z;
  }
`;

const fragmentShader = `
  uniform vec3 uColor;
  varying float vAlpha;
  varying float vDist;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float strength = 1.0 - (d * 2.0);
    strength = pow(strength, 1.6);

    // Depth fade — far particles dimmer
    float depthFade = clamp(1.0 - vDist * 0.12, 0.2, 1.0);

    gl_FragColor = vec4(uColor, strength * vAlpha * depthFade);
  }
`;

function GoldParticles({
  mouseRef,
}: {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, sizes, alphas } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const alphas = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Spread across viewport with more density in the centre
      positions[i * 3 + 0] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 0.5;

      sizes[i] = Math.random() * 2.5 + 0.5;
      alphas[i] = Math.random() * 0.55 + 0.15;
    }

    return { positions, sizes, alphas };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: GOLD_VEC3 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    []
  );

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const mat = pointsRef.current.material as THREE.ShaderMaterial;
    mat.uniforms.uTime.value = clock.elapsedTime;
    mat.uniforms.uMouse.value.set(mouseRef.current.x, mouseRef.current.y);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        <bufferAttribute attach="attributes-aAlpha" args={[alphas, 1]} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Light streak plane — a simple quad with gradient shader
const streakVert = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const streakFrag = `
  varying vec2 vUv;
  void main() {
    float fade = (1.0 - abs(vUv.x - 0.5) * 2.0) * (1.0 - vUv.y) * vUv.y * 4.0;
    gl_FragColor = vec4(0.788, 0.659, 0.298, fade * 0.06);
  }
`;

function LightStreak() {
  return (
    <mesh position={[-1.5, 0, -2]} rotation={[0, 0, -0.15]}>
      <planeGeometry args={[1.2, 8]} />
      <shaderMaterial
        vertexShader={streakVert}
        fragmentShader={streakFrag}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

interface HeroSceneProps {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

export default function HeroScene({ mouseRef }: HeroSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 70 }}
      dpr={[1, 1.5]}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
        stencil: false,
        depth: false,
      }}
      aria-hidden="true"
    >
      <GoldParticles mouseRef={mouseRef} />
      <LightStreak />
    </Canvas>
  );
}
