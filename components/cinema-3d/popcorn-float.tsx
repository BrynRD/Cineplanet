"use client"

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshWobbleMaterial } from '@react-three/drei'
import * as THREE from 'three'

function Popcorn() {
    const meshRef = useRef<THREE.Mesh>(null)

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.01
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
        }
    })

    return (
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            <group ref={meshRef}>
                {/* Base de la palomita */}
                <mesh position={[0, -0.2, 0]}>
                    <sphereGeometry args={[0.3, 16, 16]} />
                    <MeshWobbleMaterial
                        color="#FEFAE0"
                        speed={1}
                        factor={0.2}
                        roughness={0.5}
                        metalness={0.1}
                    />
                </mesh>

                {/* Bultos de la palomita */}
                {[...Array(5)].map((_, i) => {
                    const angle = (i / 5) * Math.PI * 2
                    const x = Math.cos(angle) * 0.25
                    const z = Math.sin(angle) * 0.25
                    const y = Math.random() * 0.3
                    const scale = 0.15 + Math.random() * 0.1

                    return (
                        <mesh key={i} position={[x, y, z]} scale={scale}>
                            <sphereGeometry args={[1, 12, 12]} />
                            <MeshWobbleMaterial
                                color="#FFFEF2"
                                speed={1 + i * 0.1}
                                factor={0.3}
                                roughness={0.3}
                                metalness={0.05}
                            />
                        </mesh>
                    )
                })}
            </group>
        </Float>
    )
}

export default function PopcornFloat() {
    return (
        <div className="absolute top-20 right-10 w-32 h-32 pointer-events-none z-10">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={0.5} />
                <Popcorn />
            </Canvas>
        </div>
    )
}
