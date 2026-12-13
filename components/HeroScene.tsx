"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Mesh() {
  const group = useRef<THREE.Group>(null);
  const { points, lines } = useMemo(() => {
    const n = 90;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < n; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(1.2 + Math.random() * 2.2);
      pts.push(v);
    }
    const p = new Float32Array(n * 3);
    pts.forEach((v, i) => v.toArray(p, i * 3));
    const l: number[] = [];
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++)
        if (pts[i].distanceTo(pts[j]) < 1.25) l.push(...pts[i].toArray(), ...pts[j].toArray());
    return { points: p, lines: new Float32Array(l) };
  }, []);

  useFrame(({ pointer }, dt) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += dt * 0.06;
    g.rotation.x += (pointer.y * 0.25 - g.rotation.x) * 0.03;
    g.position.x += (pointer.x * 0.3 - g.position.x) * 0.03;
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#10b981" size={0.05} sizeAttenuation transparent opacity={0.9} />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#06b6d4" transparent opacity={0.16} />
      </lineSegments>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 55 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
      <Mesh />
    </Canvas>
  );
}
