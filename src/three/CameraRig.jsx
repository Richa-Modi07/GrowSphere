import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const CameraRig = () => {
  useFrame((state) => {
    // Mouse movement influence
    const targetX = (state.pointer.x * 0.8);
    const targetY = (state.pointer.y * 0.8);

    // Smooth camera damping
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.05);
    state.camera.lookAt(0, 0, 0);
  });

  return null;
};

export default CameraRig;
