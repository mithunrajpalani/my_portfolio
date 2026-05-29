"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei";

function DistortionSphere() {
    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <Sphere args={[1, 100, 200]} scale={2}>
                <MeshDistortMaterial
                    color="#6c63ff"
                    attach="material"
                    distort={0.5}
                    speed={2}
                    roughness={0.2}
                    metalness={0.8}
                />
            </Sphere>
        </Float>
    );
}

export const FloatingShape = () => {
    return (
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-full h-[600px] opacity-20 -z-10 pointer-events-none">
            <Canvas>
                <ambientLight intensity={1} />
                <directionalLight position={[2, 1, 1]} />
                <DistortionSphere />
            </Canvas>
        </div>
    );
};
