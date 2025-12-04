"use client"

import ScrollReveal from "@/components/scroll-reveal"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function VentaEntradasPage() {
    return (
        <div className="bg-white min-h-screen">

            {/* Hero Minimalista */}
            <section className="pt-32 pb-20 bg-white">
                <div className="container mx-auto px-4 text-center max-w-5xl">
                    <ScrollReveal>
                        <Link href="/" className="inline-flex items-center gap-2 text-[#003D7A] hover:text-[#0066CC] transition-colors mb-6 text-sm font-medium">
                            <ArrowLeft size={16} />
                            Volver al Catálogo
                        </Link>
                        <div className="inline-block px-4 py-2 bg-[#003D7A]/10 text-[#003D7A] rounded-full text-sm font-semibold mb-6 ml-4">
                            Servicio Core
                        </div>
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 text-[#003D7A] leading-tight">
                            Venta de Entradas
                        </h1>
                        <p className="text-2xl md:text-3xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                            Compra tus entradas para todas nuestras funciones: 2D, 3D, Prime y Premium.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <motion.a
                                href="#caracteristicas"
                                className="px-8 py-4 bg-[#003D7A] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Ver Características
                            </motion.a>
                            <motion.a
                                href="#contacto"
                                className="px-8 py-4 border-2 border-[#003D7A] text-[#003D7A] rounded-full font-bold text-lg hover:bg-[#003D7A] hover:text-white transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Contáctanos
                            </motion.a>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Sección estilo Apple con imagen 3D flotante */}
            <section className="py-32 bg-gradient-to-b from-white to-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Funciones 2D y 3D
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Disfruta de películas en formato estándar o con tecnología 3D inmersiva.
                                </p>
                                <p className="text-lg text-gray-500 mb-8">
                                    Experiencia cinematográfica completa con la mejor calidad de imagen y sonido envolvente.
                                </p>
                                <motion.a
                                    href="#"
                                    className="inline-flex items-center text-[#00A3E0] text-lg font-semibold hover:underline"
                                    whileHover={{ x: 5 }}
                                >
                                    Conoce más →
                                </motion.a>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <motion.div
                                className="relative"
                                initial={{ y: 20 }}
                                animate={{ y: [20, 0, 20] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                style={{ filter: "drop-shadow(0px 30px 60px rgba(0, 61, 122, 0.2))" }}
                            >
                                <img
                                    src="/packaging-delivery.png"
                                    alt="Packaging Cineplanet"
                                    className="w-full h-auto"
                                />
                            </motion.div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Sección 2: Imagen izquierda, texto derecha */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <motion.div
                                className="relative"
                                initial={{ y: 20 }}
                                animate={{ y: [20, 0, 20] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                style={{ filter: "drop-shadow(0px 30px 60px rgba(0, 61, 122, 0.2))" }}
                            >
                                <img
                                    src="/combos-food.png"
                                    alt="Combos Cineplanet"
                                    className="w-full h-auto"
                                />
                            </motion.div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Combos Premium
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Completa tu experiencia con nuestros combos especiales.
                                </p>
                                <p className="text-lg text-gray-500 mb-8">
                                    Palomitas recién hechas, bebidas heladas y dulces selectos. Todo lo que necesitas en un solo paquete.
                                </p>
                                <motion.a
                                    href="#"
                                    className="inline-flex items-center text-[#00A3E0] text-lg font-semibold hover:underline"
                                    whileHover={{ x: 5 }}
                                >
                                    Ver combos →
                                </motion.a>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Sección con renders generados */}
            <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <h2 className="text-5xl md:text-6xl font-bold text-center mb-6 text-[#003D7A]">
                            Selección de Asientos
                        </h2>
                        <p className="text-center text-2xl text-gray-600 mb-20 max-w-3xl mx-auto">
                            Elige exactamente dónde quieres sentarte con nuestro mapa interactivo de la sala
                        </p>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <motion.div
                                className="relative"
                                initial={{ y: 20 }}
                                animate={{ y: [20, 0, 20] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                                style={{ filter: "drop-shadow(0px 35px 70px rgba(0, 0, 0, 0.25))" }}
                            >
                                <img
                                    src="/seat-3d.png"
                                    alt="VIP Cinema Seat"
                                    className="w-full h-auto"
                                />
                            </motion.div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <div className="space-y-8">
                                <div>
                                    <h3 className="text-3xl font-bold mb-4 text-[#003D7A]">Asientos VIP</h3>
                                    <p className="text-lg text-gray-600">
                                        Butacas reclinables con tecnología de última generación para tu máximo confort.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold mb-4 text-[#E91E8C]">Salas Prime</h3>
                                    <p className="text-lg text-gray-600">
                                        Servicio premium con espacio extra entre filas y sistema de sonido envolvente.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold mb-4 text-[#FFD700]">Reserva Garantizada</h3>
                                    <p className="text-lg text-gray-600">
                                        Tu asiento te espera exactamente donde lo elegiste. Sin sorpresas.
                                    </p>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Sección de compra online */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <div>
                                <div className="inline-block px-4 py-2 bg-[#FFD700]/20 text-[#FFD700] rounded-full text-sm font-semibold mb-6">
                                    Disponible 24/7
                                </div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Compra Online
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Reserva tus entradas en cualquier momento desde nuestra web o app móvil.
                                </p>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Sin colas, sin esperas
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Confirmación instantánea
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Pagos 100% seguros
                                    </li>
                                </ul>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <motion.div
                                className="relative"
                                initial={{ y: 20 }}
                                animate={{ y: [20, 0, 20] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                                style={{ filter: "drop-shadow(0px 30px 60px rgba(0, 163, 224, 0.15))" }}
                            >
                                <img
                                    src="/tickets-3d.png"
                                    alt="Cinema Tickets 3D"
                                    className="w-full h-auto"
                                />
                            </motion.div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-32 bg-gradient-to-b from-white to-gray-100">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                            ¿Listo para disfrutar del cine?
                        </h2>
                        <p className="text-2xl text-gray-600 mb-12 max-w-2xl mx-auto">
                            Compra tus entradas ahora y asegura tu lugar para la próxima función.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <motion.a
                                href="#"
                                className="px-10 py-5 bg-[#003D7A] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Comprar Entradas
                            </motion.a>
                            <motion.a
                                href="#"
                                className="px-10 py-5 border-2 border-[#003D7A] text-[#003D7A] rounded-full font-bold text-lg hover:bg-[#003D7A] hover:text-white transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Ver Cartelera
                            </motion.a>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    )
}
