"use client"

import ScrollReveal from "@/components/scroll-reveal"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"

// Componente de Popcorn Effect
const PopcornEffect = () => {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(15)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-2xl"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: -50,
                    }}
                    animate={{
                        y: ["0vh", "100vh"],
                        x: [0, (Math.random() - 0.5) * 100],
                        rotate: [0, 360],
                    }}
                    transition={{
                        duration: Math.random() * 5 + 5,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 5,
                    }}
                >
                    🍿
                </motion.div>
            ))}
        </div>
    )
}

export default function AtWorkPage() {
    return (
        <div className="bg-white min-h-screen overflow-hidden">

            {/* Hero con Efecto de Popcorn */}
            <section className="relative pt-32 pb-20 bg-white">
                <PopcornEffect />
                <div className="container mx-auto px-4 text-center max-w-5xl relative z-10">
                    <ScrollReveal>
                        <Link href="/" className="inline-flex items-center gap-2 text-[#003D7A] hover:text-[#E91E8C] transition-colors mb-6 text-sm font-medium">
                            <ArrowLeft size={16} />
                            Volver al Catálogo
                        </Link>
                        <div className="inline-block px-4 py-2 bg-[#003D7A]/10 text-[#003D7A] rounded-full text-sm font-semibold mb-6 ml-4">
                            Beneficios Corporativos
                        </div>
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 text-[#003D7A] leading-tight">
                            Cineplanet <span className="text-[#00A3E0]">At Work</span>
                        </h1>
                        <p className="text-2xl md:text-3xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                            Cineplanet te brinda este programa exclusivo para tus colaboradores, en el cual te ofrecemos entradas y combos a precios especiales.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* Sección Principal con 1 Imagen */}
            <section className="py-20 bg-gradient-to-b from-white to-[#003D7A]/5">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto">
                        <ScrollReveal>
                            <motion.div
                                className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white"
                                whileHover={{ scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <div className="aspect-video relative">
                                    <Image
                                        src="/at-work.png"
                                        alt="Cineplanet At Work"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </motion.div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section id="contacto" className="py-32 bg-white relative">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#003D7A]">
                                ¿Interesado en el programa?
                            </h2>
                            <p className="text-xl text-gray-600 mb-10">
                                Contáctanos para afiliar a tu empresa y brindar los mejores beneficios a tu equipo.
                            </p>
                            <motion.a
                                href="#"
                                className="px-10 py-5 bg-[#003D7A] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Contactar Ejecutivo
                            </motion.a>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    )
}
