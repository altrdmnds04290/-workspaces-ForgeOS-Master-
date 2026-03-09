import React from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { useRef } from 'react';
import { Mesh } from 'three';

function RotatingShape() {
  const meshRef = useRef<Mesh>(null!);
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.1;
      meshRef.current.rotation.y += delta * 0.15;
    }
  });
  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[2, 0]} />
      <meshStandardMaterial color="#ff6a00" wireframe={true} />
    </mesh>
  );
}

export function InteractiveCanvas() {
  return (
    <div className="canvas-container">
      <Canvas>
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} color="#8A2BE2" intensity={2} />
        <pointLight position={[-10, -10, -10]} color="#ff6a00" intensity={2} />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <RotatingShape />
      </Canvas>
    </div>
  );
}
