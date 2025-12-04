"use client"

import ScrollReveal from "@/components/scroll-reveal"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"

export default function EventosPage() {
    return (
        <div className="bg-white min-h-screen">

            {/* Hero Minimalista */}
            <section className="pt-32 pb-20 bg-white">
                <div className="container mx-auto px-4 text-center max-w-5xl">
                    <ScrollReveal>
                        <Link href="/" className="inline-flex items-center gap-2 text-[#003D7A] hover:text-[#E91E8C] transition-colors mb-6 text-sm font-medium">
                            <ArrowLeft size={16} />
                            Volver al Catálogo
                        </Link>
                        <div className="inline-block px-4 py-2 bg-[#E91E8C]/10 text-[#E91E8C] rounded-full text-sm font-semibold mb-6 ml-4">
                            Servicio Corporativo
                        </div>
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 text-[#003D7A] leading-tight">
                            Eventos Corporativos
                        </h1>
                        <p className="text-2xl md:text-3xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                            Alquila una sala para juegos en línea, lanzamientos, conferencias y reuniones presenciales o streaming.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <motion.a
                                href="#tipos-eventos"
                                className="px-8 py-4 bg-[#003D7A] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Ver Tipos de Eventos
                            </motion.a>
                            <motion.a
                                href="#contacto"
                                className="px-8 py-4 border-2 border-[#003D7A] text-[#003D7A] rounded-full font-bold text-lg hover:bg-[#003D7A] hover:text-white transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Solicitar Cotización
                            </motion.a>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Juegos en Línea / Esports */}
            <section className="py-32 bg-gradient-to-b from-white to-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <div>
                                <div className="inline-block px-4 py-2 bg-[#E91E8C]/20 text-[#E91E8C] rounded-full text-sm font-semibold mb-6">
                                    Gaming & Esports
                                </div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Torneos y Competencias
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Pantalla gigante, sonido envolvente y asientos premium para la mejor experiencia gaming.
                                </p>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Proyección en pantalla IMAX o Premium
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Sistema de sonido de última generación
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Streaming en vivo para audiencias remotas
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Capacidad de 50 a 300+ espectadores
                                    </li>
                                </ul>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <motion.div
                                className="relative"
                                whileHover={{ scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
                                    <Image
                                        src="/torneo1v1.jpg"
                                        alt="Torneos y Competencias Gaming"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </motion.div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Lanzamientos de Producto */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <motion.div
                                className="relative"
                                whileHover={{ scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
                                    <Image
                                        src="/eventos2.jpg"
                                        alt="Lanzamientos de Producto"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </motion.div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <div>
                                <div className="inline-block px-4 py-2 bg-[#FFD700]/20 text-[#D4AF37] rounded-full text-sm font-semibold mb-6">
                                    Product Launch
                                </div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Lanzamientos Impactantes
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Presenta tu producto o servicio con una experiencia cinematográfica inolvidable.
                                </p>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Presentaciones audiovisuales de alto impacto
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Catering y servicio de dulcería personalizado
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Transmisión en vivo para audiencias globales
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Branding personalizado en pantalla
                                    </li>
                                </ul>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Conferencias y Reuniones */}
            <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <div>
                                <div className="inline-block px-4 py-2 bg-[#00A3E0]/20 text-[#00A3E0] rounded-full text-sm font-semibold mb-6">
                                    Meetings & Conferences
                                </div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Reuniones Corporativas
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Salas equipadas con tecnología de punta para tus eventos empresariales.
                                </p>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Videoconferencias HD con múltiples conexiones
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Sistema de proyección para presentaciones
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Asientos cómodos tipo butaca premium
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        WiFi de alta velocidad incluido
                                    </li>
                                </ul>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <motion.div
                                className="relative"
                                whileHover={{ scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl">
                                    <Image
                                        src="/eventos3.jpg"
                                        alt="Reuniones Corporativas"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </motion.div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Tipos de Eventos */}
            <section id="tipos-eventos" className="py-32 bg-white">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <h2 className="text-5xl md:text-6xl font-bold text-center mb-6 text-[#003D7A]">
                            Todo Tipo de Eventos
                        </h2>
                        <div className="flex items-center justify-center gap-3 mb-16">
                            <div className="w-16 h-1 bg-[#E91E8C]" />
                            <span className="text-[#FFD700] text-3xl">★</span>
                            <div className="w-16 h-1 bg-[#E91E8C]" />
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {[
                            {
                                icon: "🎮",
                                title: "Torneos Gaming",
                                description: "Competencias de esports con transmisión en vivo",
                                color: "#E91E8C"
                            },
                            {
                                icon: "🎬",
                                title: "Estrenos Privados",
                                description: "Proyecciones exclusivas para tu equipo o clientes",
                                color: "#003D7A"
                            },
                            {
                                icon: "👥",
                                title: "Capacitaciones",
                                description: "Formación empresarial con tecnología audiovisual",
                                color: "#00A3E0"
                            },
                            {
                                icon: "🎤",
                                title: "Presentaciones",
                                description: "Pitch de startups y presentaciones de negocios",
                                color: "#FFD700"
                            },
                            {
                                icon: "🎊",
                                title: "Team Building",
                                description: "Actividades de integración con entretenimiento",
                                color: "#E91E8C"
                            },
                            {
                                icon: "📡",
                                title: "Streaming Events",
                                description: "Transmisiones en vivo a múltiples locaciones",
                                color: "#00A3E0"
                            },
                        ].map((evento, index) => (
                            <ScrollReveal key={index} delay={index * 0.1}>
                                <motion.div
                                    className="p-8 bg-white rounded-2xl shadow-lg text-center"
                                    whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
                                >
                                    <motion.div
                                        className="text-6xl mb-4"
                                        whileHover={{ scale: 1.2, rotate: 10 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        {evento.icon}
                                    </motion.div>
                                    <h3
                                        className="text-2xl font-bold mb-3"
                                        style={{ color: evento.color }}
                                    >
                                        {evento.title}
                                    </h3>
                                    <p className="text-gray-600">
                                        {evento.description}
                                    </p>
                                </motion.div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Beneficios */}
            <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-[#003D7A]">
                            ¿Por qué elegir nuestras salas?
                        </h2>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {[
                            {
                                number: "300+",
                                label: "Capacidad por Sala",
                                description: "Desde reuniones íntimas hasta eventos masivos",
                                color: "#003D7A"
                            },
                            {
                                number: "4K",
                                label: "Proyección Ultra HD",
                                description: "Calidad de imagen cinematográfica",
                                color: "#00A3E0"
                            },
                            {
                                number: "24/7",
                                label: "Disponibilidad",
                                description: "Horarios flexibles según tus necesidades",
                                color: "#E91E8C"
                            },
                            {
                                number: "100%",
                                label: "Servicio Personalizado",
                                description: "Equipo dedicado para tu evento",
                                color: "#FFD700"
                            },
                        ].map((stat, index) => (
                            <ScrollReveal key={index} delay={index * 0.1}>
                                <motion.div
                                    className="p-8 text-center"
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <div
                                        className="text-6xl md:text-7xl font-bold mb-4"
                                        style={{ color: stat.color }}
                                    >
                                        {stat.number}
                                    </div>
                                    <div className="text-2xl font-bold mb-2 text-gray-800">
                                        {stat.label}
                                    </div>
                                    <p className="text-gray-600">
                                        {stat.description}
                                    </p>
                                </motion.div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section id="contacto" className="py-32 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                ¿Listo para tu próximo evento?
                            </h2>
                            <p className="text-2xl text-gray-600 mb-12">
                                Contáctanos para una cotización personalizada y hagamos realidad tu evento corporativo.
                            </p>
                            <div className="flex flex-wrap gap-4 justify-center">
                                <motion.a
                                    href="#"
                                    className="px-10 py-5 bg-[#E91E8C] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Solicitar Cotización
                                </motion.a>
                                <motion.a
                                    href="#"
                                    className="px-10 py-5 border-2 border-[#003D7A] text-[#003D7A] rounded-full font-bold text-lg hover:bg-[#003D7A] hover:text-white transition-all inline-block"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Ver Disponibilidad
                                </motion.a>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    )
}
