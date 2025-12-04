"use client"

import ScrollReveal from "@/components/scroll-reveal"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Globe, Laptop, CreditCard, UserCheck } from "lucide-react"

export default function WebCineplanetPage() {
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
                            Plataforma Digital
                        </div>
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 text-[#003D7A] leading-tight">
                            Web Cineplanet
                        </h1>
                        <p className="text-2xl md:text-3xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                            Tu portal de entretenimiento. Compra entradas, revisa la cartelera y gestiona tu cuenta desde cualquier dispositivo.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <motion.a
                                href="https://www.cineplanet.com.pe"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-4 bg-[#003D7A] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block flex items-center gap-2"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Globe size={20} />
                                Ir a la Web
                            </motion.a>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Feature Principal con Imagen */}
            <section className="py-20 bg-gradient-to-b from-white to-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <motion.div
                                className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white"
                                whileHover={{ scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <div className="aspect-video relative">
                                    <Image
                                        src="/web.jpg"
                                        alt="Web Cineplanet Interface"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </motion.div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <div className="space-y-8">
                                <h2 className="text-5xl font-bold text-[#003D7A]">
                                    Experiencia Completa
                                </h2>
                                <p className="text-xl text-gray-600 leading-relaxed">
                                    Nuestra web está diseñada para ofrecerte la mejor experiencia de usuario. Encuentra todo lo que necesitas para tu visita al cine en un solo lugar.
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {[
                                        { icon: <Laptop className="text-[#00A3E0]" />, text: "Diseño Responsive" },
                                        { icon: <CreditCard className="text-[#E91E8C]" />, text: "Pagos Seguros" },
                                        { icon: <UserCheck className="text-[#003D7A]" />, text: "Perfil de Usuario" },
                                        { icon: <Globe className="text-[#FFD700]" />, text: "Acceso 24/7" },
                                    ].map((item, idx) => (
                                        <motion.div
                                            key={idx}
                                            className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100"
                                            whileHover={{ scale: 1.05, backgroundColor: "#F0F9FF" }}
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
            <section className="py-32 bg-white relative">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <div className="max-w-4xl mx-auto bg-[#00A3E0] rounded-3xl p-12 md:p-20 text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-[#003D7A] rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2"></div>

                            <h2 className="text-4xl md:text-5xl font-bold mb-6 relative z-10">
                                ¿Listo para tu próxima película?
                            </h2>
                            <p className="text-xl text-blue-50 mb-10 relative z-10">
                                Visita nuestra web y compra tus entradas ahora mismo.
                            </p>
                            <motion.a
                                href="https://www.cineplanet.com.pe"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-10 py-5 bg-white text-[#00A3E0] rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block relative z-10"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Visitar Cineplanet.com.pe
                            </motion.a>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    )
}
