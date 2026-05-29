"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function ParticleField() {
    const ref = useRef<THREE.Points>(null!);

    // Create sphere of particles
    const particles = useMemo(() => {
        const temp = new Float32Array(2000 * 3);
        for (let i = 0; i < 2000; i++) {
            const theta = 2 * Math.PI * Math.random();
            const phi = Math.acos(2 * Math.random() - 1);
            const r = 2 + Math.random() * 2;

            temp[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            temp[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            temp[i * 3 + 2] = r * Math.cos(phi);
        }
        return temp;
    }, []);

    useFrame((state, delta) => {
        ref.current.rotation.x -= delta / 10;
        ref.current.rotation.y -= delta / 15;
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={particles} stride={3} frustumCulled={false}>
                <PointMaterial
                    transparent
                    color="#6c63ff"
                    size={0.015}
                    sizeAttenuation={true}
                    depthWrite={false}
                    blending={THREE.AdditiveBlending}
                />
            </Points>
        </group>
    );
}

export const GlobalBackground = () => {
    return (
        <div className="fixed inset-0 -z-10 bg-[#0a0a0f] pointer-events-none">
            <Canvas camera={{ position: [0, 0, 5] }}>
                <ambientLight intensity={0.5} />
                <ParticleField />
            </Canvas>
        </div>
    );
};
