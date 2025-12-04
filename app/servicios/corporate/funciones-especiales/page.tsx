"use client"

import ScrollReveal from "@/components/scroll-reveal"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"

export default function FuncionesEspecialesPage() {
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
                            Servicio Corporativo
                        </div>
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 text-[#003D7A] leading-tight">
                            Funciones Especiales
                        </h1>
                        <p className="text-2xl md:text-3xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                            Disfruta de salas exclusivas para ti y tus invitados, con películas en estreno, contenido alternativo y mucho más.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <motion.a
                                href="#tipos-funciones"
                                className="px-8 py-4 bg-[#003D7A] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Ver Opciones
                            </motion.a>
                            <motion.a
                                href="#contacto"
                                className="px-8 py-4 border-2 border-[#003D7A] text-[#003D7A] rounded-full font-bold text-lg hover:bg-[#003D7A] hover:text-white transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Reservar Ahora
                            </motion.a>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Estrenos Exclusivos */}
            <section className="py-32 bg-gradient-to-b from-white to-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <div>
                                <div className="inline-block px-4 py-2 bg-[#E91E8C]/20 text-[#E91E8C] rounded-full text-sm font-semibold mb-6">
                                    Estreno Privado
                                </div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Películas en Estreno
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Sé el primero en ver los últimos estrenos en una sala solo para ti y tus invitados.
                                </p>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Acceso anticipado a películas más esperadas
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Sala exclusiva con capacidad de 20 a 300 personas
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Proyección en formatos 2D, 3D, IMAX o Premium
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Servicio de dulcería personalizado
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
                                        src="/especial1.png"
                                        alt="Películas en Estreno"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </motion.div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Contenido Alternativo */}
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
                                        src="/especial2.jpg"
                                        alt="Contenido Alternativo"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </motion.div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <div>
                                <div className="inline-block px-4 py-2 bg-[#00A3E0]/20 text-[#00A3E0] rounded-full text-sm font-semibold mb-6">
                                    Contenido Especial
                                </div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Contenido Alternativo
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Desde operas y conciertos hasta documentales y eventos deportivos en vivo.
                                </p>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Transmisiones en vivo de eventos especiales
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Óperas, ballets y conciertos de clase mundial
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Documentales y contenido educativo
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Eventos deportivos y e-sports
                                    </li>
                                </ul>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Eventos Privados */}
            <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <div>
                                <div className="inline-block px-4 py-2 bg-[#FFD700]/20 text-[#D4AF37] rounded-full text-sm font-semibold mb-6">
                                    100% Privado
                                </div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Tu Sala Exclusiva
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Celebra cumpleaños, reuniones familiares o eventos corporativos en un ambiente único.
                                </p>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Control total del contenido a proyectar
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Decoración personalizada permitida
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Paquetes de catering a medida
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Horarios flexibles según disponibilidad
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
                                        src="/especial3.jpg"
                                        alt="Tu Sala Exclusiva"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </motion.div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Tipos de Funciones */}
            <section id="tipos-funciones" className="py-32 bg-white">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <h2 className="text-5xl md:text-6xl font-bold text-center mb-6 text-[#003D7A]">
                            Opciones para Todos
                        </h2>
                        <div className="flex items-center justify-center gap-3 mb-16">
                            <div className="w-16 h-1 bg-[#FFD700]" />
                            <span className="text-[#FFD700] text-3xl">★</span>
                            <div className="w-16 h-1 bg-[#FFD700]" />
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {[
                            {
                                icon: "🎂",
                                title: "Cumpleaños",
                                description: "Celebra tu día especial con una película y tus amigos",
                                color: "#E91E8C"
                            },
                            {
                                icon: "💑",
                                title: "Citas Románticas",
                                description: "Velada privada para dos con película a elección",
                                color: "#E91E8C"
                            },
                            {
                                icon: "👨‍👩‍👧‍👦",
                                title: "Reunión Familiar",
                                description: "Disfruta en familia de tus películas favoritas",
                                color: "#003D7A"
                            },
                            {
                                icon: "🎓",
                                title: "Graduaciones",
                                description: "Celebra tus logros con un evento cinematográfico",
                                color: "#00A3E0"
                            },
                            {
                                icon: "⚽",
                                title: "Deportes en Vivo",
                                description: "Ve el partido en pantalla gigante con tus amigos",
                                color: "#FFD700"
                            },
                            {
                                icon: "🎮",
                                title: "Gaming Nights",
                                description: "Conecta tu consola y juega en pantalla IMAX",
                                color: "#E91E8C"
                            },
                        ].map((funcion, index) => (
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
                                        {funcion.icon}
                                    </motion.div>
                                    <h3
                                        className="text-2xl font-bold mb-3"
                                        style={{ color: funcion.color }}
                                    >
                                        {funcion.title}
                                    </h3>
                                    <p className="text-gray-600">
                                        {funcion.description}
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
                            ¿Qué incluye tu función especial?
                        </h2>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                        {[
                            {
                                icon: "🎬",
                                title: "Proyección Privada",
                                description: "Sala exclusiva sin otras personas",
                                color: "#003D7A"
                            },
                            {
                                icon: "🍿",
                                title: "Combos Especiales",
                                description: "Paquetes de dulcería personalizados",
                                color: "#FFD700"
                            },
                            {
                                icon: "🎵",
                                title: "Audio Premium",
                                description: "Sistema de sonido envolvente",
                                color: "#00A3E0"
                            },
                            {
                                icon: "💺",
                                title: "Butacas VIP",
                                description: "Asientos reclinables ultra cómodos",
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
            <section id="contacto" className="py-32 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                ¿Listo para tu función especial?
                            </h2>
                            <p className="text-2xl text-gray-600 mb-12">
                                Reserva tu sala exclusiva y vive una experiencia cinematográfica única.
                            </p>
                            <div className="flex flex-wrap gap-4 justify-center">
                                <motion.a
                                    href="#"
                                    className="px-10 py-5 bg-[#D4AF37] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Reservar Ahora
                                </motion.a>
                                <motion.a
                                    href="#"
                                    className="px-10 py-5 border-2 border-[#003D7A] text-[#003D7A] rounded-full font-bold text-lg hover:bg-[#003D7A] hover:text-white transition-all inline-block"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Ver Precios
                                </motion.a>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    )
}
