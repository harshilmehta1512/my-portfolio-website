"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";

const skillsData = [
  { name: "PyTorch", category: "ML" },
  { name: "TensorFlow", category: "ML" },
  { name: "HuggingFace", category: "LLM" },
  { name: "LangChain", category: "LLM" },
  { name: "Python", category: "Lang" },
  { name: "Kubernetes", category: "Infra" },
  { name: "Docker", category: "Infra" },
  { name: "AWS", category: "Infra" },
  { name: "RAG", category: "LLM" },
  { name: "CUDA", category: "ML" },
  { name: "FastAPI", category: "Lang" },
  { name: "MLflow", category: "Infra" },
  { name: "TensorRT", category: "ML" },
  { name: "JAX", category: "ML" },
  { name: "TypeScript", category: "Lang" },
  { name: "Pinecone", category: "LLM" },
  { name: "GNN", category: "ML" },
  { name: "RL", category: "ML" },
  { name: "Triton", category: "Infra" },
  { name: "Ray", category: "Infra" },
];

const categoryColors: Record<string, string> = {
  ML: "#533afd",
  LLM: "#f96bee",
  Lang: "#ea2261",
  Infra: "#003770",
};

function fibonacci(n: number): [number, number, number][] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    return [Math.cos(theta) * r * 2, y * 2, Math.sin(theta) * r * 2];
  });
}

function SkillNode({
  position,
  name,
  category,
}: {
  position: [number, number, number];
  name: string;
  category: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const color = categoryColors[category] || "#533afd";

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.scale.setScalar(
        1 + Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.05
      );
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} />
      </mesh>
      <Text
        position={[0, 0.18, 0]}
        fontSize={0.13}
        color={color}
        anchorX="center"
        anchorY="middle"
        renderOrder={1}
      >
        {name}
      </Text>
    </group>
  );
}

function Globe() {
  const groupRef = useRef<THREE.Group>(null);
  const positions = useMemo(() => fibonacci(skillsData.length), []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Wireframe sphere */}
      <mesh>
        <sphereGeometry args={[2.2, 32, 32]} />
        <meshBasicMaterial
          color="#533afd"
          wireframe
          opacity={0.06}
          transparent
        />
      </mesh>

      {skillsData.map((skill, i) => (
        <SkillNode
          key={skill.name}
          position={positions[i]}
          name={skill.name}
          category={skill.category}
        />
      ))}
    </group>
  );
}

export default function SkillGlobe() {
  return (
    <div className="w-full h-96 rounded-2xl overflow-hidden" style={{ background: "linear-gradient(135deg, #0d253d, #1c1e54)" }}>
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#533afd" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#f96bee" />
        <Globe />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          minPolarAngle={Math.PI * 0.2}
          maxPolarAngle={Math.PI * 0.8}
        />
      </Canvas>
    </div>
  );
}
