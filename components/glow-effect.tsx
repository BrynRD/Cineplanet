"use client"

import { motion } from "framer-motion"

interface GlowEffectProps {
    color?: string
    size?: "sm" | "md" | "lg" | "xl"
    position?: "center" | "top" | "bottom" | "left" | "right"
    intensity?: "low" | "medium" | "high"
}

export default function GlowEffect({
    color = "#004A8C",
    size = "lg",
    position = "center",
    intensity = "high"
}: GlowEffectProps) {

    const sizeMap = {
        sm: "300px",
        md: "500px",
        lg: "700px",
        xl: "900px"
    }

    const intensityMap = {
        low: 0.3,
        medium: 0.5,
        high: 0.7
    }

    const positionMap = {
        center: "50% 50%",
        top: "50% 20%",
        bottom: "50% 80%",
        left: "20% 50%",
        right: "80% 50%"
    }

    const glowSize = sizeMap[size]
    const opacity = intensityMap[intensity]
    const pos = positionMap[position]

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Glow principal */}
            <motion.div
                className="absolute"
                style={{
                    width: glowSize,
                    height: glowSize,
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    background: `radial-gradient(circle, ${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(80px)",
                }}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{
                    scale: [0.8, 1, 0.9, 1],
                    opacity: [0, opacity, opacity * 0.8, opacity]
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut"
                }}
            />

            {/* Glow secundario para más profundidad */}
            <motion.div
                className="absolute"
                style={{
                    width: `calc(${glowSize} * 0.6)`,
                    height: `calc(${glowSize} * 0.6)`,
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    background: `radial-gradient(circle, ${color}FF 0%, transparent 60%)`,
                    filter: "blur(40px)",
                }}
                initial={{ scale: 1 }}
                animate={{
                    scale: [1, 1.1, 0.95, 1],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                    delay: 0.5
                }}
            />

            {/* Anillo exterior sutil */}
            <div
                className="absolute"
                style={{
                    width: `calc(${glowSize} * 1.3)`,
                    height: `calc(${glowSize} * 1.3)`,
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    background: `radial-gradient(circle, transparent 40%, ${color}20 50%, transparent 70%)`,
                    filter: "blur(60px)",
                }}
            />
        </div>
    )
}
