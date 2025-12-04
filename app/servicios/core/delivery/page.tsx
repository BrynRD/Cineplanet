"use client"

import ScrollReveal from "@/components/scroll-reveal"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function DeliveryPage() {
    return (
        <div className="bg-white min-h-screen">

            {/* Hero Minimalista */}
            <section className="pt-32 pb-20 bg-white">
                <div className="container mx-auto px-4 text-center max-w-5xl">
                    <ScrollReveal>
                        <Link href="/" className="inline-flex items-center gap-2 text-[#003D7A] hover:text-[#10B981] transition-colors mb-6 text-sm font-medium">
                            <ArrowLeft size={16} />
                            Volver al Catálogo
                        </Link>
                        <div className="inline-block px-4 py-2 bg-[#10B981]/10 text-[#10B981] rounded-full text-sm font-semibold mb-6 ml-4">
                            Servicio Core
                        </div>
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 text-[#003D7A] leading-tight">
                            Cineplanet en Casa
                        </h1>
                        <p className="text-2xl md:text-3xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                            Disfruta de nuestros productos favoritos en la comodidad de tu hogar.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <motion.a
                                href="#como-funciona"
                                className="px-8 py-4 bg-[#10B981] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Pedir Ahora
                            </motion.a>
                            <motion.a
                                href="#productos"
                                className="px-8 py-4 border-2 border-[#003D7A] text-[#003D7A] rounded-full font-bold text-lg hover:bg-[#003D7A] hover:text-white transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Ver Productos
                            </motion.a>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Hero Ilustración */}
            <section className="py-32 bg-gradient-to-b from-white to-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <div>
                                <div className="inline-block px-4 py-2 bg-[#10B981]/20 text-[#10B981] rounded-full text-sm font-semibold mb-6">
                                    Entrega 24-48 horas
                                </div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    ¿Antojo de tu canchita favorita?
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Pide ahora y recibe en tu casa las palomitas, combos y dulces de Cineplanet.
                                </p>
                                <p className="text-lg text-gray-500 mb-8">
                                    Delivery rápido y seguro mediante nuestras apps asociadas. Rastreo en tiempo real y envases reutilizables para cuidar el planeta.
                                </p>
                                <motion.a
                                    href="#"
                                    className="inline-flex items-center text-[#00A3E0] text-lg font-semibold hover:underline"
                                    whileHover={{ x: 5 }}
                                >
                                    Descargar app →
                                </motion.a>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <motion.div
                                className="relative"
                                initial={{ y: 20 }}
                                animate={{ y: [20, 0, 20] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                style={{ filter: "drop-shadow(0px 30px 60px rgba(16, 185, 129, 0.2))" }}
                            >
                                <img
                                    src="/delivery1.jpg"
                                    alt="Delivery Cineplanet"
                                    className="w-full h-auto rounded-3xl"
                                />
                            </motion.div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Cómo funciona */}
            <section id="como-funciona" className="py-32 bg-white">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <h2 className="text-5xl md:text-6xl font-bold text-center mb-6 text-[#003D7A]">
                            Tres pasos para disfrutar
                        </h2>
                        <p className="text-center text-2xl text-gray-600 mb-20 max-w-3xl mx-auto">
                            Proceso simple y rápido para recibir tus productos favoritos
                        </p>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
                        {[
                            {
                                number: "1",
                                title: "Elegí tus productos",
                                description: "Navega por nuestro catálogo de palomitas, combos, bebidas y dulces",
                                icon: "🛍️",
                                color: "#003D7A"
                            },
                            {
                                number: "2",
                                title: "Realiza tu pedido",
                                description: "Completa tu orden mediante nuestras apps asociadas de delivery",
                                icon: "📱",
                                color: "#10B981"
                            },
                            {
                                number: "3",
                                title: "Recibe en casa",
                                description: "Tu pedido llega en 24-48 horas con rastreo en tiempo real",
                                icon: "🏠",
                                color: "#FFD700"
                            },
                        ].map((step, index) => (
                            <ScrollReveal key={index} delay={index * 0.15}>
                                <motion.div
                                    className="text-center relative"
                                    whileHover={{ y: -8 }}
                                >
                                    <div
                                        className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-3xl font-bold"
                                        style={{ backgroundColor: step.color }}
                                    >
                                        {step.number}
                                    </div>
                                    <motion.div
                                        className="text-6xl mb-6"
                                        whileHover={{ scale: 1.2, rotate: 10 }}
                                        transition={{ type: "spring", stiffness: 300 }}
                                    >
                                        {step.icon}
                                    </motion.div>
                                    <h3 className="text-2xl font-bold mb-4" style={{ color: step.color }}>
                                        {step.title}
                                    </h3>
                                    <p className="text-gray-600 text-lg leading-relaxed">
                                        {step.description}
                                    </p>
                                </motion.div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Productos disponibles */}
            <section id="productos" className="py-32 bg-gradient-to-b from-gray-50 to-white">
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
                                    src="/delivery2.png"
                                    alt="Productos Delivery"
                                    className="w-full h-auto rounded-3xl"
                                />
                            </motion.div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Todo lo que amas del cine
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Palomitas recién hechas, bebidas heladas y dulces selectos directo a tu puerta.
                                </p>

                                <div className="space-y-6">
                                    {[
                                        { text: "Palomitas en todos los tamaños", icon: "🍿" },
                                        { text: "Combos familiares y personales", icon: "🥤" },
                                        { text: "Dulces y snacks importados", icon: "🍫" },
                                        { text: "Bebidas y postres especiales", icon: "🥤" },
                                    ].map((item, i) => (
                                        <motion.div
                                            key={i}
                                            className="flex items-center gap-4"
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.1 }}
                                        >
                                            <div className="text-4xl">{item.icon}</div>
                                            <p className="text-xl text-gray-700">
                                                {item.text}
                                            </p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Beneficios */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <h2 className="text-5xl md:text-6xl font-bold text-center mb-4 text-[#003D7A]">
                            Beneficios exclusivos
                        </h2>
                        <div className="flex items-center justify-center gap-3 mb-16">
                            <div className="w-16 h-1 bg-[#10B981]" />
                            <span className="text-[#FFD700] text-3xl">★</span>
                            <div className="w-16 h-1 bg-[#10B981]" />
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                        {[
                            {
                                icon: "⚡",
                                title: "Entrega Rápida",
                                description: "24-48 horas de entrega garantizada",
                                color: "#003D7A"
                            },
                            {
                                icon: "📍",
                                title: "Rastreo Real",
                                description: "Seguimiento en tiempo real de tu pedido",
                                color: "#10B981"
                            },
                            {
                                icon: "♻️",
                                title: "Eco-Friendly",
                                description: "Envases reutilizables y sostenibles",
                                color: "#00A3E0"
                            },
                            {
                                icon: "🎁",
                                title: "Promociones",
                                description: "Descuentos exclusivos para delivery",
                                color: "#E91E8C"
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
                                    <h3 className="text-xl font-bold mb-3" style={{ color: beneficio.color }}>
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

            {/* Apps asociadas */}
            <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                            Pide desde tu app favorita
                        </h2>
                        <p className="text-2xl text-gray-600 mb-12 max-w-2xl mx-auto">
                            Disponible en las principales plataformas de delivery
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <div className="flex flex-wrap items-center justify-center gap-8 mb-12">
                            {/* Logos de apps de delivery */}
                            {[
                                { name: "Rappi", logo: "/rappi.png" },
                                { name: "PedidosYa", logo: "/pedidosya.png" },
                                { name: "Uber Eats", logo: "/uber.png" },
                                { name: "Glovo", logo: "/glovo.png" }
                            ].map((app, i) => (
                                <motion.div
                                    key={i}
                                    className="w-32 h-32 p-4 rounded-2xl bg-white shadow-lg flex items-center justify-center"
                                    whileHover={{ scale: 1.1, y: -5, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
                                >
                                    <img
                                        src={app.logo}
                                        alt={`Logo ${app.name}`}
                                        className="w-full h-full object-contain"
                                        onError={(e) => {
                                            // Fallback si la imagen no existe
                                            e.currentTarget.style.display = 'none'
                                            e.currentTarget.parentElement!.innerHTML = `<span class="text-gray-400 text-sm font-semibold">${app.name}</span>`
                                        }}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.3}>
                        <p className="text-gray-500 text-lg">
                            También disponible directamente desde nuestros canales digitales
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                ¿Listo para disfrutar Cineplanet en casa?
                            </h2>
                            <p className="text-2xl text-gray-600 mb-12">
                                Hace tu pedido ahora y recibí todo lo que te gusta del cine en la comodidad de tu hogar.
                            </p>
                            <div className="flex flex-wrap gap-4 justify-center">
                                <motion.a
                                    href="#"
                                    className="px-10 py-5 bg-[#10B981] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Pedir Ahora
                                </motion.a>
                                <motion.a
                                    href="#"
                                    className="px-10 py-5 border-2 border-[#003D7A] text-[#003D7A] rounded-full font-bold text-lg hover:bg-[#003D7A] hover:text-white transition-all inline-block"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Ver Productos
                                </motion.a>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    )
}
