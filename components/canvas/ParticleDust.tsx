'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSceneStore } from '@/store/useSceneStore';

export function ParticleDust() {
  const pointsRef = useRef<THREE.Points>(null);
  const quality = useSceneStore((s) => s.quality);
  const theme = useSceneStore((s) => s.theme);
  const isDark = theme === 'dark';

  const count = quality === 'high' ? 140 : 60;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    // Deterministic seeded PRNG (Mulberry32) so particle layout is pure across renders
    let seed = 0x9e3779b9;
    const nextRand = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    for (let i = 0; i < count; i++) {
      // Spread across x [-7, 7], y [5, -38], z [-3, 3]
      pos[i * 3] = (nextRand() - 0.5) * 14;
      pos[i * 3 + 1] = 5 - nextRand() * 44;
      pos[i * 3 + 2] = (nextRand() - 0.5) * 6;
    }

    return pos;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y = t * 0.02;
    pointsRef.current.position.y = Math.sin(t * 0.25) * 0.2;
    pointsRef.current.rotation.x = Math.sin(t * 0.15) * 0.05;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color={isDark ? '#FFC928' : '#946600'}
        transparent
        opacity={isDark ? 0.42 : 0.30}
        sizeAttenuation
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
        depthWrite={false}
      />
    </points>
  );
}
