"use client"

import ScrollReveal from "@/components/scroll-reveal"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"

export default function EntradasCombosPage() {
    return (
        <div className="bg-white min-h-screen">

            {/* Hero Minimalista */}
            <section className="pt-32 pb-20 bg-white">
                <div className="container mx-auto px-4 text-center max-w-5xl">
                    <ScrollReveal>
                        <Link href="/" className="inline-flex items-center gap-2 text-[#003D7A] hover:text-[#00A3E0] transition-colors mb-6 text-sm font-medium">
                            <ArrowLeft size={16} />
                            Volver al Catálogo
                        </Link>
                        <div className="inline-block px-4 py-2 bg-[#00A3E0]/10 text-[#00A3E0] rounded-full text-sm font-semibold mb-6 ml-4">
                            Servicio Corporativo
                        </div>
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 text-[#003D7A] leading-tight">
                            Entradas y Combos
                        </h1>
                        <p className="text-2xl md:text-3xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                            Adquiere nuestros productos con precios diferenciados para colaboradores o fidelización de clientes.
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

            {/* Incentivos Laborales */}
            <section className="py-32 bg-gradient-to-b from-white to-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <div>
                                <div className="inline-block px-4 py-2 bg-[#003D7A]/10 text-[#003D7A] rounded-full text-sm font-semibold mb-6">
                                    Para Colaboradores
                                </div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    El Mejor Incentivo
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Reconoce el esfuerzo de tu equipo con momentos de entretenimiento y diversión.
                                </p>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Precios preferenciales por volumen
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Válido en cualquier cine a nivel nacional
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Flexibilidad de uso (Lunes a Domingo)
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Entrega física o digital inmediata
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
                                        src="/incen1.jpg"
                                        alt="Incentivos Laborales"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </motion.div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Fidelización de Clientes */}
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
                                        src="/cinema-combo-deals-special-offers.jpg"
                                        alt="Fidelización de Clientes"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </motion.div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <div>
                                <div className="inline-block px-4 py-2 bg-[#E91E8C]/10 text-[#E91E8C] rounded-full text-sm font-semibold mb-6">
                                    Fidelización
                                </div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Premia a tus Clientes
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Crea campañas de marketing impactantes regalando experiencias de cine.
                                </p>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Ideal para promociones y sorteos
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Personalización con tu marca (Gift Cards)
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Alto valor percibido por el cliente
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Gestión simple y rápida
                                    </li>
                                </ul>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Catálogo de Productos */}
            <section id="productos" className="py-32 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <h2 className="text-5xl md:text-6xl font-bold text-center mb-6 text-[#003D7A]">
                            Nuestros Productos
                        </h2>
                        <div className="flex items-center justify-center gap-3 mb-16">
                            <div className="w-16 h-1 bg-[#00A3E0]" />
                            <span className="text-[#FFD700] text-3xl">★</span>
                            <div className="w-16 h-1 bg-[#00A3E0]" />
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {[
                            {
                                icon: "🎟️",
                                title: "Vales Corporativos",
                                description: "Entradas físicas válidas para cualquier película y horario.",
                                color: "#003D7A"
                            },
                            {
                                icon: "📱",
                                title: "Códigos Digitales",
                                description: "Envío instantáneo por email. Ideal para campañas masivas.",
                                color: "#00A3E0"
                            },
                            {
                                icon: "🍿",
                                title: "Vales de Dulcería",
                                description: "Canjeables por combos de popcorn y bebida.",
                                color: "#E91E8C"
                            },
                            {
                                icon: "💳",
                                title: "Gift Cards",
                                description: "Tarjetas recargables con saldo para usar en todo el cine.",
                                color: "#FFD700"
                            },
                            {
                                icon: "🕶️",
                                title: "Packs 3D / Prime",
                                description: "Experiencias premium para clientes VIP.",
                                color: "#003D7A"
                            },
                            {
                                icon: "📦",
                                title: "Kits de Regalo",
                                description: "Entradas + Combo + Merchandising exclusivo.",
                                color: "#E91E8C"
                            },
                        ].map((producto, index) => (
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
                                        {producto.icon}
                                    </motion.div>
                                    <h3
                                        className="text-2xl font-bold mb-3"
                                        style={{ color: producto.color }}
                                    >
                                        {producto.title}
                                    </h3>
                                    <p className="text-gray-600">
                                        {producto.description}
                                    </p>
                                </motion.div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Beneficios Corporativos */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-[#003D7A]">
                            Beneficios para tu Empresa
                        </h2>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                        {[
                            {
                                icon: "📉",
                                title: "Precios Escalonados",
                                description: "A mayor volumen, mejor precio unitario",
                                color: "#003D7A"
                            },
                            {
                                icon: "📝",
                                title: "Deducible",
                                description: "Facturación corporativa 100% deducible",
                                color: "#00A3E0"
                            },
                            {
                                icon: "⏳",
                                title: "Vigencia Extendida",
                                description: "Hasta 6 meses para canjear los vales",
                                color: "#E91E8C"
                            },
                            {
                                icon: "👩‍💼",
                                title: "Asesoría Dedicada",
                                description: "Ejecutivo de cuenta asignado a tu empresa",
                                color: "#FFD700"
                            },
                        ].map((beneficio, index) => (
                            <ScrollReveal key={index} delay={index * 0.1}>
                                <motion.div
                                    className="text-center p-6 rounded-2xl"
                                    whileHover={{ scale: 1.05, backgroundColor: "rgba(0, 61, 122, 0.03)" }}
                                >
                                    <motion.div
                                        className="text-6xl mb-4"
                                        whileHover={{ scale: 1.2, rotate: 10 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        {beneficio.icon}
                                    </motion.div>
                                    <h3
                                        className="text-xl font-bold mb-3"
                                        style={{ color: beneficio.color }}
                                    >
                                        {beneficio.title}
                                    </h3>
                                    <p className="text-gray-600">
                                        {beneficio.description}
                                    </p>
                                </motion.div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section id="contacto" className="py-32 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                Impulsa tu negocio con Cineplanet
                            </h2>
                            <p className="text-2xl text-gray-600 mb-12">
                                Solicita tu cotización hoy mismo y descubre los planes especiales para empresas.
                            </p>
                            <div className="flex flex-wrap gap-4 justify-center">
                                <motion.a
                                    href="#"
                                    className="px-10 py-5 bg-[#003D7A] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Contactar Asesor
                                </motion.a>
                                <motion.a
                                    href="#"
                                    className="px-10 py-5 border-2 border-[#00A3E0] text-[#00A3E0] rounded-full font-bold text-lg hover:bg-[#00A3E0] hover:text-white transition-all inline-block"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Descargar Tarifario
                                </motion.a>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    )
}
