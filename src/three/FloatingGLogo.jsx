import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Center,
  Text3D,
  Icosahedron,
} from "@react-three/drei";

const FloatingGLogo = () => {
  const letterRef = useRef();
  const outerWireframeRef = useRef();
  const ringRef = useRef();

  useFrame((state, delta) => {
    if (letterRef.current) {
      letterRef.current.rotation.y += delta * 0.2;
    }
    if (outerWireframeRef.current) {
    //   outerWireframeRef.current.rotation.x -= delta * 0.1;
      outerWireframeRef.current.rotation.y += delta * 0.2;
    }
    if (ringRef.current) {
    //   ringRef.current.rotation.z += delta * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      {/* The "G" mark itself */}
      <Center>
        <Text3D
          ref={letterRef}
          font="/font.json"
          size={2.4}
          height={0.5}
          curveSegments={32}
          bevelEnabled
          bevelThickness={0.04}
          bevelSize={0.025}
          bevelSegments={8}
        >
          G
          <MeshDistortMaterial
            color="#ffffff"
            attach="material"
            distort={0.1}
            speed={1}
            roughness={0.1}
            metalness={0.9}
          />
        </Text3D>
      </Center>

      {/* Outer Wireframe Satellite Mesh */}
      <Icosahedron ref={outerWireframeRef} args={[1, 2]} scale={3}>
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

      <mesh rotation={[-Math.PI / 3, -5, 0]}>
        <torusGeometry args={[3.8, 0.015, 16, 100]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.4} />
      </mesh>
    </Float>
  );
};

export default FloatingGLogo;
