"use client"

import ScrollReveal from "@/components/scroll-reveal"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, PartyPopper, Cake, Music, Gift } from "lucide-react"

// Componente de Confeti Simple
const Confetti = () => {
    const colors = ["#E91E8C", "#FFD700", "#00A3E0", "#003D7A"];
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-3 h-3 rounded-full"
                    style={{
                        backgroundColor: colors[i % colors.length],
                        left: `${Math.random() * 100}%`,
                        top: -20,
                    }}
                    animate={{
                        y: ["0vh", "100vh"],
                        x: [0, (Math.random() - 0.5) * 200],
                        rotate: [0, 360],
                    }}
                    transition={{
                        duration: Math.random() * 5 + 5,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 5,
                    }}
                />
            ))}
        </div>
    )
}

export default function PlanetFiestaPage() {
    return (
        <div className="bg-white min-h-screen overflow-hidden">

            {/* Hero con Efecto de Fiesta */}
            <section className="relative pt-32 pb-20 bg-white">
                <Confetti />
                <div className="container mx-auto px-4 text-center max-w-5xl relative z-10">
                    <ScrollReveal>
                        <Link href="/" className="inline-flex items-center gap-2 text-[#003D7A] hover:text-[#E91E8C] transition-colors mb-6 text-sm font-medium">
                            <ArrowLeft size={16} />
                            Volver al Catálogo
                        </Link>
                        <div className="inline-block px-4 py-2 bg-[#E91E8C]/10 text-[#E91E8C] rounded-full text-sm font-semibold mb-6 ml-4">
                            Celebraciones
                        </div>
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 text-[#003D7A] leading-tight">
                            Planet <span className="text-[#E91E8C]">Fiesta</span>
                        </h1>
                        <p className="text-2xl md:text-3xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                            ¡Celebra un cumpleaños de película! La mejor diversión, tu película favorita y combos deliciosos.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <motion.a
                                href="#paquetes"
                                className="px-8 py-4 bg-[#E91E8C] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block flex items-center gap-2"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <PartyPopper size={20} />
                                Ver Paquetes
                            </motion.a>
                            <motion.a
                                href="#contacto"
                                className="px-8 py-4 border-2 border-[#003D7A] text-[#003D7A] rounded-full font-bold text-lg hover:bg-[#003D7A] hover:text-white transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Reservar Fecha
                            </motion.a>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Sección Principal con 1 Imagen */}
            <section className="py-20 bg-gradient-to-b from-white to-[#E91E8C]/5">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <motion.div
                                className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white"
                                whileHover={{ scale: 1.02, rotate: -2 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <div className="aspect-[4/3] relative">
                                    <Image
                                        src="/planet_fiesta_banana.png"
                                        alt="Planet Fiesta Celebración"
                                        fill
                                        className="object-cover"
                                    />
                                    {/* Overlay decorativo */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#E91E8C]/40 to-transparent mix-blend-overlay"></div>
                                </div>

                                {/* Badge Flotante */}
                                <motion.div
                                    className="absolute -bottom-6 -right-6 bg-[#FFD700] text-[#003D7A] p-6 rounded-full shadow-xl font-bold text-xl rotate-12 border-4 border-white"
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                >
                                    ¡Diversión<br />Total!
                                </motion.div>
                            </motion.div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <div className="space-y-8">
                                <h2 className="text-5xl font-bold text-[#003D7A]">
                                    Tu Cumpleaños en el Cine
                                </h2>
                                <p className="text-xl text-gray-600 leading-relaxed">
                                    Olvídate de la organización y déjanos hacer de tu día especial un recuerdo inolvidable. Nosotros nos encargamos de todo para que tú solo te preocupes por disfrutar.
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {[
                                        { icon: <Cake className="text-[#E91E8C]" />, text: "Torta Temática" },
                                        { icon: <Gift className="text-[#FFD700]" />, text: "Regalo para el Cumpleañero" },
                                        { icon: <Music className="text-[#00A3E0]" />, text: "Música y Animación" },
                                        { icon: <PartyPopper className="text-[#003D7A]" />, text: "Invitaciones Digitales" },
                                    ].map((item, idx) => (
                                        <motion.div
                                            key={idx}
                                            className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100"
                                            whileHover={{ scale: 1.05, backgroundColor: "#FFF0F5" }}
                                        >
                                            <div className="p-3 bg-gray-50 rounded-full">
                                                {item.icon}
                                            </div>
                                            <span className="font-semibold text-gray-700">{item.text}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* CTA Final */}
            <section id="contacto" className="py-32 bg-white relative">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <div className="max-w-4xl mx-auto bg-[#003D7A] rounded-3xl p-12 md:p-20 text-white relative overflow-hidden">
                            {/* Círculos decorativos de fondo */}
                            <div className="absolute top-0 left-0 w-64 h-64 bg-[#E91E8C] rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
                            <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#FFD700] rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2"></div>

                            <h2 className="text-4xl md:text-5xl font-bold mb-6 relative z-10">
                                ¿Quieres una fiesta inolvidable?
                            </h2>
                            <p className="text-xl text-blue-100 mb-10 relative z-10">
                                Reserva hoy tu Planet Fiesta y asegura la fecha perfecta para tu celebración.
                            </p>
                            <motion.a
                                href="#"
                                className="px-10 py-5 bg-[#FFD700] text-[#003D7A] rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block relative z-10"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                ¡Quiero mi Fiesta!
                            </motion.a>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    )
}
