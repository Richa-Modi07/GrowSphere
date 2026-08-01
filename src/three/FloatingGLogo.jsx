import * as THREE from "three";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Icosahedron } from "@react-three/drei";
function Capsule({ position, rotation }) {
  return (
    <mesh position={position} rotation={rotation} scale={[1.6, 0.48, 1.5]}>
      {/* Flat rounded pill */}
      <sphereGeometry args={[0.2, 30, 30]} />
      <meshStandardMaterial
        color="#999"
        roughness={0.3}
        metalness={0.7}
        clearcoat={1}
      />
    </mesh>
  );
}

export default function FloatingGLogo() {
  const group = useRef();
  const outerWireframeRef = useRef();
  const ringRef = useRef();

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.25;
    }
    if (outerWireframeRef.current) {
      outerWireframeRef.current.rotation.x -= delta * 0.1;
      outerWireframeRef.current.rotation.y += delta * 0.2;
    }
    if (ringRef.current) {
      //   ringRef.current.rotation.z += delta * 0.3;
    }
  });

  const capsules = useMemo(() => {
    const items = [];

    const radius = 1.5;
    const total = 60;

    for (let i = 0; i < total; i++) {
      let angle =
        Math.PI * 2 - (i / (total - 1)) * THREE.MathUtils.degToRad(300);
      let x = Math.cos(angle) * radius;
      let y = Math.sin(angle) * radius;

      let rot = angle + Math.PI;

      items.push({
        position: [x, y, 0],
        rotation: [0, 0, rot],
      });
    }

    // Inner G bar

    for (let i = 0; i < 10; i++) {
      items.push({
        position: [0 + i * 0.18, -0.15, 0],
        rotation: [0, 0, Math.PI / 5],
      });
    }

    return items;
  }, []);

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <group ref={group}>
        {capsules.map((c, i) => (
          <Capsule key={i} position={c.position} rotation={c.rotation} />
        ))}
      </group>

      {/* Outer Wireframe Satellite Mesh */}
      <Icosahedron ref={outerWireframeRef} args={[1, 2]} scale={2.5}>
        <meshStandardMaterial
          color="#ffffff"
          wireframe
          transparent
          opacity={0.15}
        />
      </Icosahedron>

      {/* Rotating Energy Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3, 0.015, 16, 100]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.4} />
      </mesh>

      <mesh rotation={[-Math.PI / 3, -5, 0]}>
        <torusGeometry args={[3, 0.015, 16, 100]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.4} />
      </mesh>
    </Float>
  );
}
