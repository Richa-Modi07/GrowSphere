import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Sphere, MeshDistortMaterial } from "@react-three/drei";
import CanvasLoader from "../Loader";

const RotatingGrowthCore = () => {
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#8b5cf6" />
      <directionalLight position={[-10, -10, -5]} intensity={1} color="#06b6d4" />
      <pointLight position={[0, 0, 0]} intensity={2} color="#10b981" />

      {/* Main Distorted Core Sphere */}
      <Sphere ref={meshRef} args={[1, 64, 64]} scale={2.4}>
        <MeshDistortMaterial
          color="#8b5cf6"
          attach="material"
          distort={0.4}
          speed={2.5}
          roughness={0.2}
          metalness={0.8}
          wireframe={false}
        />
      </Sphere>

      {/* Outer Wireframe Satellite Orbit */}
      <Sphere args={[1, 32, 32]} scale={3.1}>
        <meshStandardMaterial
          color="#06b6d4"
          wireframe
          transparent
          opacity={0.25}
        />
      </Sphere>
    </Float>
  );
};

const GrowthSphereCanvas = () => {
  return (
    <div className="w-full h-[420px] lg:h-[540px] relative">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ preserveDrawingBuffer: true, antialias: true }}
      >
        <Suspense fallback={<CanvasLoader />}>
          <OrbitControls
            enableZoom={false}
            autoRotate
            autoRotateSpeed={1.5}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 3}
          />
          <RotatingGrowthCore />
        </Suspense>
      </Canvas>
      
      {/* Decorative Glow Ring around 3D canvas */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-72 h-72 lg:w-96 lg:h-96 rounded-full bg-purple-600/10 blur-3xl" />
      </div>
    </div>
  );
};

export default GrowthSphereCanvas;
