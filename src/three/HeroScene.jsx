import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Particles from "./Particles";
import Lights from "./Lights";
import CameraRig from "./CameraRig";
import Loader from "../components/Loader";
import FloatingGLogo from "./FloatingGLogo";
const HeroScene = () => {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      >
        <Suspense fallback={<Loader />}>
          <Lights />
          <Particles count={400} />
          <FloatingGLogo />
          {/* <CameraRig /> */}
          {/* <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.8}
            maxPolarAngle={Math.PI / 1.8}
            minPolarAngle={Math.PI / 2.2}
          /> */}
        </Suspense>
      </Canvas>

      {/* Subtle Ambient Monochrome White Radial Backdrop Glow */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-80 h-80 lg:w-[450px] lg:h-[450px] rounded-full bg-white/5 blur-[120px]" />
      </div>
    </div>
  );
};

export default HeroScene;
