import React from "react";

const Lights = () => {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" />
      <directionalLight position={[-10, -10, -10]} intensity={0.5} color="#888888" />
      <pointLight position={[0, 0, 5]} intensity={2} color="#ffffff" />
    </>
  );
};

export default Lights;
