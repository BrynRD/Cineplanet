"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"
import ScrollReveal from "./scroll-reveal"
import GlowEffect from "./glow-effect"

interface ServiceHeroProps {
    title: string
    subtitle: string
    description: string
    imageSrc: string
    category: "core" | "corporativo" | "digital"
    children?: ReactNode
}

const categoryColors = {
    core: "#004A8C",
    corporativo: "#0066CC",
    digital: "#3399FF",
}

export default function ServiceHero({
    title,
    subtitle,
    description,
    imageSrc,
    category,
    children,
}: ServiceHeroProps) {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url(${imageSrc})`,
                        filter: "brightness(0.3)",
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />

                {/* Glow Effect */}
                <GlowEffect color={categoryColors[category]} size="xl" intensity="high" />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 py-32 text-center text-white">
                <ScrollReveal>
                    <motion.div
                        className="inline-block px-6 py-2 rounded-full text-sm font-semibold text-white mb-6 backdrop-blur-sm"
                        style={{ backgroundColor: `${categoryColors[category]}AA` }}
                        whileHover={{ scale: 1.05 }}
                    >
                        {subtitle}
                    </motion.div>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                    <motion.h1
                        className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        {title}
                    </motion.h1>
                </ScrollReveal>

                <ScrollReveal delay={0.3}>
                    <p className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed max-w-3xl mx-auto">
                        {description}
                    </p>
                </ScrollReveal>

                {children && (
                    <ScrollReveal delay={0.4}>
                        <div className="flex flex-wrap gap-4 justify-center">{children}</div>
                    </ScrollReveal>
                )}
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-white/70 z-20"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
            >
                <span className="text-sm font-medium">Scroll</span>
                <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    />
                </svg>
            </motion.div>
        </section>
    )
}
