"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function AIOrb() {
  const groupRef = useRef<THREE.Group>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Gentle float up/down
      groupRef.current.position.y = Math.sin(t * 1.4) * 0.06;
      groupRef.current.rotation.y = t * 0.4;
    }
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z = t * 0.6;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.x = t * 0.5;
      ringTwoRef.current.rotation.z = -t * 0.3;
    }
    if (coreRef.current) {
      // Very subtle pulse on the core
      const pulse = 0.95 + Math.sin(t * 2.5) * 0.05;
      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Core glowing sphere */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.48, 32, 32]} />
        <meshStandardMaterial
          color="#533afd"
          emissive="#4434d4"
          emissiveIntensity={0.7}
          roughness={0.1}
          metalness={0.6}
        />
      </mesh>

      {/* Inner glow halo */}
      <mesh>
        <sphereGeometry args={[0.54, 32, 32]} />
        <meshStandardMaterial
          color="#665efd"
          transparent
          opacity={0.12}
          roughness={0}
          metalness={0}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Ring 1 — purple, tilted */}
      <mesh ref={ringOneRef} rotation={[Math.PI * 0.28, 0, 0]}>
        <torusGeometry args={[0.78, 0.03, 16, 80]} />
        <meshStandardMaterial
          color="#b9b9f9"
          emissive="#b9b9f9"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Ring 2 — pink, different axis */}
      <mesh ref={ringTwoRef} rotation={[Math.PI * 0.1, Math.PI * 0.4, 0]}>
        <torusGeometry args={[0.68, 0.025, 16, 80]} />
        <meshStandardMaterial
          color="#f96bee"
          emissive="#f96bee"
          emissiveIntensity={0.6}
        />
      </mesh>
    </group>
  );
}

export default function ChatAvatarScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 2.2], fov: 58 }}
      gl={{ alpha: true, antialias: true }}
      style={{ background: "transparent", width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[2, 2, 3]} intensity={2.5} color="#ffffff" />
      <pointLight position={[-2, -1, 1]} intensity={0.8} color="#b9b9f9" />
      <AIOrb />
    </Canvas>
  );
}
