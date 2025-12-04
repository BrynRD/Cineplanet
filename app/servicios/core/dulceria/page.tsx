"use client"

import ScrollReveal from "@/components/scroll-reveal"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function DulceriaPage() {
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
                            Servicio Core
                        </div>
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 text-[#003D7A] leading-tight">
                            Dulcería
                        </h1>
                        <p className="text-2xl md:text-3xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                            La mejor selección de snacks, bebidas y combos en todos nuestros locales.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <motion.a
                                href="#productos"
                                className="px-8 py-4 bg-[#003D7A] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Ver Productos
                            </motion.a>
                            <motion.a
                                href="#combos"
                                className="px-8 py-4 border-2 border-[#003D7A] text-[#003D7A] rounded-full font-bold text-lg hover:bg-[#003D7A] hover:text-white transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Ver Combos
                            </motion.a>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Sección Palomitas - estilo Apple */}
            <section className="py-32 bg-gradient-to-b from-white to-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <div>
                                <div className="inline-block px-4 py-2 bg-[#FFD700]/20 text-[#FFD700] rounded-full text-sm font-semibold mb-6">
                                    Recién hechas
                                </div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Palomitas Clásicas
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Icónicas, crujientes y deliciosas en todos los tamaños.
                                </p>
                                <p className="text-lg text-gray-500 mb-8">
                                    Preparadas cada hora con ingredientes premium. Disponibles en mini, mediano, grande y jumbo para satisfacer todos los antojos.
                                </p>
                                <motion.a
                                    href="#"
                                    className="inline-flex items-center text-[#00A3E0] text-lg font-semibold hover:underline"
                                    whileHover={{ x: 5 }}
                                >
                                    Ver tamaños →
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
                                    src="/popcorn-float.png"
                                    alt="Palomitas Cineplanet"
                                    className="w-full h-auto"
                                />
                            </motion.div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Sección Combos - imagen izquierda */}
            <section id="combos" className="py-32 bg-white">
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
                                    src="/combo-float.png"
                                    alt="Combos Cineplanet"
                                    className="w-full h-auto"
                                />
                            </motion.div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Combos Especiales
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Todo lo que necesitas en un solo paquete, con hasta 30% de ahorro.
                                </p>
                                <p className="text-lg text-gray-500 mb-8">
                                    Palomitas recién hechas, bebidas heladas y dulces selectos. Diseñados para ti, para compartir en pareja o disfrutar en familia.
                                </p>
                                <motion.a
                                    href="#"
                                    className="inline-flex items-center text-[#00A3E0] text-lg font-semibold hover:underline"
                                    whileHover={{ x: 5 }}
                                >
                                    Explorar combos →
                                </motion.a>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Grid de Productos */}
            <section id="productos" className="py-32 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <h2 className="text-5xl md:text-6xl font-bold text-center mb-6 text-[#003D7A]">
                            Más de 50 Productos
                        </h2>
                        <p className="text-center text-2xl text-gray-600 mb-20 max-w-3xl mx-auto">
                            Frescos y preparados diariamente en todos nuestros cines
                        </p>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
                        {[
                            {
                                icon: "🥤",
                                title: "Bebidas Heladas",
                                description: "Refrescos, jugos y bebidas especiales en todos los tamaños",
                                color: "#003D7A"
                            },
                            {
                                icon: "🍫",
                                title: "Dulces Importados",
                                description: "Chocolates, gomitas y dulces de marcas internacionales",
                                color: "#E91E8C"
                            },
                            {
                                icon: "🌭",
                                title: "Hot Dogs & Nachos",
                                description: "Snacks calientes preparados al momento",
                                color: "#FFD700"
                            },
                            {
                                icon: "🍕",
                                title: "Combos Familiares",
                                description: "Paquetes especiales para grupos de 2, 4 o más personas",
                                color: "#003D7A"
                            },
                        
                           
                            {
                                icon: "🍦",
                                title: "Postres & Helados",
                                description: "Dulces, helados y postres para completar tu experiencia",
                                color: "#E91E8C"
                            },
                        ].map((producto, index) => (
                            <ScrollReveal key={index} delay={index * 0.1}>
                                <motion.div
                                    className="text-center p-8"
                                    whileHover={{ y: -8 }}
                                >
                                    <motion.div
                                        className="text-7xl mb-6"
                                        whileHover={{ scale: 1.2, rotate: 10 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        {producto.icon}
                                    </motion.div>
                                    <h3 className="text-2xl font-bold mb-4" style={{ color: producto.color }}>
                                        {producto.title}
                                    </h3>
                                    <p className="text-gray-600 text-lg leading-relaxed">
                                        {producto.description}
                                    </p>
                                </motion.div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <h2 className="text-5xl md:text-6xl font-bold text-center mb-4 text-[#003D7A]">
                            Dulcería en Números
                        </h2>
                        <div className="flex items-center justify-center gap-3 mb-16">
                            <div className="w-16 h-1 bg-[#E91E8C]" />
                            <span className="text-[#FFD700] text-3xl">★</span>
                            <div className="w-16 h-1 bg-[#E91E8C]" />
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
                        {[
                            {
                                number: "50+",
                                label: "Productos Disponibles",
                                color: "#003D7A"
                            },
                            {
                                number: "100%",
                                label: "Recetas Caseras",
                                color: "#E91E8C"
                            },
                            {
                                number: "24/7",
                                label: "Frescura Garantizada",
                                color: "#FFD700"
                            },
                        ].map((stat, index) => (
                            <ScrollReveal key={index} delay={index * 0.1}>
                                <motion.div
                                    className="text-center p-8"
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <div className="text-6xl md:text-7xl font-bold mb-4" style={{ color: stat.color }}>
                                        {stat.number}
                                    </div>
                                    <div className="text-xl text-gray-700">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Experiencia */}
            <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Protagonistas de tu Entretenimiento
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Nuestro equipo está siempre listo para brindarte la mejor experiencia.
                                </p>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Palomitas frescas hechas cada hora
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Ingredientes de primera calidad
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Atención personalizada y rápida
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Opciones para todos los gustos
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
                                <img
                                    src="/combos-food.png"
                                    alt="Dulcería Cineplanet"
                                    className="rounded-3xl w-full shadow-2xl"
                                />
                            </motion.div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                            ¿Listo para disfrutar?
                        </h2>
                        <p className="text-2xl text-gray-600 mb-12 max-w-2xl mx-auto">
                            Pasa por nuestra dulcería antes de tu función y lleva tus snacks favoritos.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <motion.a
                                href="#"
                                className="px-10 py-5 bg-[#003D7A] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Ver Combos
                            </motion.a>
                            <motion.a
                                href="#"
                                className="px-10 py-5 border-2 border-[#E91E8C] text-[#E91E8C] rounded-full font-bold text-lg hover:bg-[#E91E8C] hover:text-white transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Pedir Delivery
                            </motion.a>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    )
}
