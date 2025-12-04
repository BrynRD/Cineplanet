"use client"

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function FilmReel() {
    const groupRef = useRef<THREE.Group>(null)

    useFrame((_state, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.z += delta * 0.5
        }
    })

    return (
        <group ref={groupRef}>
            {/* Centro del carrete */}
            <mesh>
                <cylinderGeometry args={[0.3, 0.3, 0.1, 32]} />
                <meshStandardMaterial color="#004A8C" metalness={0.8} roughness={0.2} />
            </mesh>

            {/* Círculo exterior */}
            <mesh>
                <torusGeometry args={[1, 0.05, 16, 32]} />
                <meshStandardMaterial color="#003366" metalness={0.7} roughness={0.3} />
            </mesh>

            {/* Radios del carrete (6) */}
            {[...Array(6)].map((_, i) => {
                const angle = (i / 6) * Math.PI * 2
                const x = Math.cos(angle) * 0.65
                const z = Math.sin(angle) * 0.65

                return (
                    <mesh key={i} position={[x, 0, z]} rotation={[0, angle + Math.PI / 2, 0]}>
                        <boxGeometry args={[0.1, 0.1, 0.7]} />
                        <meshStandardMaterial color="#0066CC" metalness={0.6} roughness={0.4} />
                    </mesh>
                )
            })}

            {/* Perforaciones de película (decorativo) */}
            {[...Array(32)].map((_, i) => {
                const angle = (i / 32) * Math.PI * 2
                const x = Math.cos(angle) * 1
                const z = Math.sin(angle) * 1

                return (
                    <mesh key={`hole-${i}`} position={[x, 0, z]} scale={0.8}>
                        <cylinderGeometry args={[0.02, 0.02, 0.15, 8]} />
                        <meshStandardMaterial color="#001a33" />
                    </mesh>
                )
            })}
        </group>
    )
}

interface FilmReelLoaderProps {
    size?: number
}

export default function FilmReelLoader({ size = 100 }: FilmReelLoaderProps) {
    return (
        <div style={{ width: size, height: size }} className="mx-auto">
            <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
                <ambientLight intensity={0.4} />
                <directionalLight position={[5, 5, 5]} intensity={0.8} />
                <pointLight position={[-5, -5, -5]} intensity={0.3} />
                <FilmReel />
            </Canvas>
        </div>
    )
}
