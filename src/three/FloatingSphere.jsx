import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Icosahedron } from "@react-three/drei";

const FloatingSphere = () => {
  const innerSphereRef = useRef();
  const outerWireframeRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (innerSphereRef.current) {
      innerSphereRef.current.rotation.x += delta * 0.15;
      innerSphereRef.current.rotation.y += delta * 0.25;
    }
    if (outerWireframeRef.current) {
      outerWireframeRef.current.rotation.x -= delta * 0.1;
      outerWireframeRef.current.rotation.y -= delta * 0.2;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.3;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={1.2} floatIntensity={1.8}>
      {/* Inner Distorted Monochrome Core */}
      <Sphere ref={innerSphereRef} args={[1, 64, 64]} scale={2.2}>
        <MeshDistortMaterial
          color="#ffffff"
          attach="material"
          distort={0.35}
          speed={2}
          roughness={0.1}
          metalness={0.9}
          wireframe={false}
        />
      </Sphere>

      {/* Outer Wireframe Satellite Mesh */}
      <Icosahedron ref={outerWireframeRef} args={[1, 2]} scale={3.1}>
        <meshStandardMaterial
          color="#ffffff"
          wireframe
          transparent
          opacity={0.15}
        />
      </Icosahedron>

      {/* Rotating Energy Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.8, 0.015, 16, 100]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.4} />
      </mesh>

      <mesh rotation={[-Math.PI / 4, 0, 0]}>
        <torusGeometry args={[4.2, 0.008, 16, 100]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.2} />
      </mesh>
    </Float>
  );
};

export default FloatingSphere;
