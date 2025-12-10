"use client"

import ScrollReveal from "@/components/scroll-reveal"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function SocioMasPage() {
    const socios = [
        {
            name: "Socio Clásico",
            level: "0 a 15 visitas",
            card: "/card-classic.png",
            color: "#003D7A",
            benefits: [
                "Lunes y Miércoles a precio de Martes [2D]",
                "Cartelera al correo electrónico",
                "Combo Socio a precio especial por cada 5 puntos",
                "Entrada Socio a precio especial por cada 5 puntos",
                "Regalo de cumpleaños: 1 entrada 2D"
            ]
        },
        {
            name: "Socio Plata",
            level: "16 a 29 visitas",
            card: "/card-silver.png",
            color: "#9CA3AF",
            benefits: [
                "Lunes y Miércoles a precio de Martes [2D]",
                "Cartelera al correo electrónico",
                "Combo Socio por cada 5 puntos (L-D)",
                "Entrada Socio por cada 5 puntos (L-V)",
                "Cumpleaños: 2 entradas 2D + Combo Especial",
                "Combo Plata: cancha grande + 2 bebidas medianas"
            ]
        },
        {
            name: "Socio Oro",
            level: "30 a 59 visitas",
            card: "/card-gold.png",
            color: "#D4AF37",
            benefits: [
                "Lunes y Miércoles a precio de Martes [2D]",
                "Cartelera al correo electrónico",
                "Combo Socio por cada 5 puntos (L-D)",
                "Entrada Socio por cada 5 puntos (L-D)",
                "Cumpleaños: 2 entradas 2D + Combo Especial",
                "Combo Oro: Simple, Dúo o Trío"
            ]
        },
        {
            name: "Socio Black",
            level: "60 visitas a más",
            card: "/card-black.png",
            color: "#000000",
            benefits: [
                "Lunes y Miércoles precio Martes (2D, 3D, Prime)",
                "Cartelera al correo electrónico",
                "Combo Socio por cada 5 puntos (L-D)",
                "Entrada Socio por cada 5 puntos (L-D)",
                "Cumpleaños: 2 entradas 2D + Combo Especial",
                "Beneficios exclusivos premium"
            ]
        }
    ]

    return (
        <div className="bg-white min-h-screen">

            {/* Hero Minimalista */}
            <section className="pt-32 pb-20 bg-white">
                <div className="container mx-auto px-4 text-center max-w-5xl">
                    <ScrollReveal>
                        <Link href="/" className="inline-flex items-center gap-2 text-[#003D7A] hover:text-[#D4AF37] transition-colors mb-6 text-sm font-medium">
                            <ArrowLeft size={16} />
                            Volver al Catálogo
                        </Link>
                        <div className="inline-block px-4 py-2 bg-[#FFD700]/10 text-[#D4AF37] rounded-full text-sm font-semibold mb-6 ml-4">
                            Servicio Core
                        </div>
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 text-[#003D7A] leading-tight">
                            Socio+
                        </h1>
                        <p className="text-2xl md:text-3xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                            Acumula puntos en cada visita y disfruta beneficios exclusivos según tu categoría.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <motion.a
                                href="#categorias"
                                className="px-8 py-4 bg-[#003D7A] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Ver Categorías
                            </motion.a>
                            <motion.a
                                href="#como-funciona"
                                className="px-8 py-4 border-2 border-[#003D7A] text-[#003D7A] rounded-full font-bold text-lg hover:bg-[#003D7A] hover:text-white transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                ¿Cómo Funciona?
                            </motion.a>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Cómo funciona */}
            <section id="como-funciona" className="py-32 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <h2 className="text-5xl md:text-6xl font-bold text-center mb-6 text-[#003D7A]">
                            Acumula y Disfruta
                        </h2>
                        <p className="text-center text-2xl text-gray-600 mb-20 max-w-3xl mx-auto">
                            Cada visita suma puntos que puedes canjear por descuentos
                        </p>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
                        {[
                            {
                                number: "1",
                                title: "Regístrate Gratis",
                                description: "Crea tu cuenta Socio+ y comienza a acumular desde tu primera visita",
                                icon: "👤",
                                color: "#003D7A"
                            },
                            {
                                number: "2",
                                title: "Acumula Puntos",
                                description: "1 visita = 1 punto. Máximo 2 puntos por día para avanzar de categoría",
                                icon: "⭐",
                                color: "#D4AF37"
                            },
                            {
                                number: "3",
                                title: "Canjea Beneficios",
                                description: "Usa tus puntos para descuentos en entradas, combos y dulcería",
                                icon: "🎁",
                                color: "#00A3E0"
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

            {/* Categorías de Socios */}
            <section id="categorias" className="py-32 bg-white">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <h2 className="text-5xl md:text-6xl font-bold text-center mb-6 text-[#003D7A]">
                            Cuatro Categorías
                        </h2>
                        <div className="flex items-center justify-center gap-3 mb-16">
                            <div className="w-16 h-1 bg-[#D4AF37]" />
                            <span className="text-[#FFD700] text-3xl">★</span>
                            <div className="w-16 h-1 bg-[#D4AF37]" />
                        </div>
                    </ScrollReveal>

                    <div className="space-y-20 max-w-7xl mx-auto">
                        {socios.map((socio, index) => (
                            <ScrollReveal key={index} delay={index * 0.1}>
                                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>

                                    {/* Tarjeta */}
                                    <motion.div
                                        className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}
                                        initial={{ y: 20 }}
                                        whileInView={{ y: 0 }}
                                        viewport={{ once: true }}
                                        whileHover={{ scale: 1.03, y: -10 }}
                                        transition={{ type: "spring", stiffness: 200 }}
                                        style={{ filter: "drop-shadow(0px 30px 60px rgba(0, 0, 0, 0.2))" }}
                                    >
                                        <img
                                            src={socio.card}
                                            alt={`Tarjeta ${socio.name}`}
                                            className="w-full h-auto rounded-2xl"
                                        />
                                    </motion.div>

                                    {/* Beneficios */}
                                    <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                                        <div
                                            className="inline-block px-4 py-2 rounded-full text-sm font-semibold mb-4"
                                            style={{
                                                backgroundColor: `${socio.color}15`,
                                                color: socio.color
                                            }}
                                        >
                                            {socio.level}
                                        </div>
                                        <h3
                                            className="text-4xl md:text-5xl font-bold mb-6"
                                            style={{ color: socio.color }}
                                        >
                                            {socio.name}
                                        </h3>

                                        <ul className="space-y-4">
                                            {socio.benefits.map((benefit, i) => (
                                                <motion.li
                                                    key={i}
                                                    className="flex items-start gap-3 text-lg text-gray-700"
                                                    initial={{ opacity: 0, x: -20 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: i * 0.1 }}
                                                >
                                                    <span
                                                        className="text-2xl mt-1 flex-shrink-0"
                                                        style={{ color: socio.color }}
                                                    >
                                                        ✓
                                                    </span>
                                                    <span>{benefit}</span>
                                                </motion.li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Sistema de Puntos */}
            <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto">
                        <ScrollReveal>
                            <h2 className="text-5xl md:text-6xl font-bold text-center mb-6 text-[#003D7A]">
                                Sistema de Puntos
                            </h2>
                            <p className="text-center text-2xl text-gray-600 mb-16">
                                Cada visita cuenta para tu progreso
                            </p>
                        </ScrollReveal>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {[
                                {
                                    icon: "🎬",
                                    title: "1 Visita = 1 Punto",
                                    description: "Cada vez que compras una entrada, acumulas un punto automáticamente",
                                    color: "#003D7A"
                                },
                                {
                                    icon: "📅",
                                    title: "Máximo 2 por Día",
                                    description: "Puedes acumular hasta 2 puntos diarios para avanzar de categoría",
                                    color: "#00A3E0"
                                },
                                {
                                    icon: "🍿",
                                    title: "Canjea por Combos",
                                    description: "Cada 5 puntos = Combo Socio a precio especial en dulcería",
                                    color: "#E91E8C"
                                },
                                {
                                    icon: "🎫",
                                    title: "Descuentos en Entradas",
                                    description: "Cada 5 puntos = Entrada Socio con precio preferencial",
                                    color: "#FFD700"
                                },
                            ].map((item, index) => (
                                <ScrollReveal key={index} delay={index * 0.1}>
                                    <motion.div
                                        className="p-8 bg-white rounded-2xl shadow-lg"
                                        whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0,0,0,0.15)" }}
                                    >
                                        <div className="text-6xl mb-4">{item.icon}</div>
                                        <h3
                                            className="text-2xl font-bold mb-3"
                                            style={{ color: item.color }}
                                        >
                                            {item.title}
                                        </h3>
                                        <p className="text-gray-600 text-lg">
                                            {item.description}
                                        </p>
                                    </motion.div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                ¿Listo para ser Socio+?
                            </h2>
                            <p className="text-2xl text-gray-600 mb-12">
                                Regístrate gratis y comienza a disfrutar beneficios desde tu primera visita.
                            </p>
                            <div className="flex flex-wrap gap-4 justify-center">
                                <motion.a
                                    href="#"
                                    className="px-10 py-5 bg-[#D4AF37] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Registrarme Ahora
                                </motion.a>
                                <motion.a
                                    href="#"
                                    className="px-10 py-5 border-2 border-[#003D7A] text-[#003D7A] rounded-full font-bold text-lg hover:bg-[#003D7A] hover:text-white transition-all inline-block"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Ver Más Información
                                </motion.a>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    )
}
