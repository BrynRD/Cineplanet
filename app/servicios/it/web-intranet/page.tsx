"use client"

import ScrollReveal from "@/components/scroll-reveal"
import ServiceTabs from "@/components/service-tabs"
import SpecsTable from "@/components/specs-table"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Globe, Code, Zap } from "lucide-react"
import { SERVICES_DATA } from "@/lib/services-data"

export default function WebIntranetPage() {
    const service = SERVICES_DATA.it.services.find(s => s.id === 16)!

    return (
        <div className="bg-white min-h-screen">
            {/* Split Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-b from-[#f0f9ff] to-white">
                <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[80%] bg-[#00A3E0]/10 rounded-full blur-3xl pointer-events-none" />

                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <ScrollReveal>
                            <Link href="/#servicios-ti" className="inline-flex items-center gap-2 text-[#00A3E0] hover:text-[#0066CC] transition-colors mb-6 text-sm font-medium group">
                                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                                Volver a Gestión de TI
                            </Link>
                            <div className="inline-block px-4 py-2 bg-[#00A3E0]/10 text-[#00A3E0] rounded-full text-sm font-semibold mb-6">
                                Web & Intranet
                            </div>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-[#003D7A] leading-tight">
                                {service.title}
                            </h1>
                            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
                                {service.description}
                            </p>

                            <motion.div
                                className="flex flex-wrap gap-4"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                <a href="#servicios" className="px-8 py-4 bg-[#00A3E0] text-white rounded-full font-bold shadow-lg hover:shadow-[#00A3E0]/30 hover:scale-105 transition-all">
                                    Ver Plataformas
                                </a>
                            </motion.div>
                        </ScrollReveal>

                        <div className="relative">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8 }}
                                className="relative z-10"
                            >
                                {/* Placeholder for Web/Intranet */}
                                <img
                                    src="/it-web-intranet.png"
                                    alt="Web e Intranet"
                                    className="w-full h-auto rounded-3xl shadow-2xl skew-y-1 hover:skew-y-0 transition-transform duration-700"
                                    onError={(e) => {
                                        e.currentTarget.src = "/app-cineplanet.png" // Fallback
                                    }}
                                />

                                <motion.div
                                    className="absolute bottom-10 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4"
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.6 }}
                                >
                                    <div className="bg-[#003D7A] p-3 rounded-xl text-white">
                                        <Code size={24} />
                                    </div>
                                    <div>
                                        <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">Desarrollo</div>
                                        <div className="text-lg font-bold text-gray-900">In-House</div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                            {service.features.map((feature, index) => (
                                <div key={index} className="flex flex-col gap-4 p-6 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-gray-100 group">
                                    <div className="w-12 h-12 bg-[#00A3E0]/10 rounded-full flex items-center justify-center text-[#00A3E0] group-hover:scale-110 transition-transform">
                                        <Globe size={24} />
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900">{feature}</h3>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Services Tabs */}
            <section id="servicios" className="py-20 bg-gray-50 relative">
                <div className="container mx-auto px-4 max-w-6xl">
                    <ScrollReveal>
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold text-[#003D7A] mb-4">
                                Soluciones Digitales
                            </h2>
                            <p className="text-xl text-gray-600">Herramientas para la gestión interna</p>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <ServiceTabs services={service.subServices || []} color="#00A3E0" />
                    </ScrollReveal>
                </div>
            </section>

            {/* Tech Specs */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <ScrollReveal>
                        <h2 className="text-3xl font-bold mb-8 text-[#003D7A] text-center">Tiempos de Implementación</h2>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 transform hover:-translate-y-1 transition-transform">
                            <SpecsTable services={service.subServices || []} color="#00A3E0" />
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-[#003D7A] text-white">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <div className="inline-block p-4 rounded-full bg-white/10 mb-6">
                            <Zap size={32} />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            ¿Necesitas un cambio en la web?
                        </h2>
                        <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
                            Gestionamos actualizaciones de contenido y nuevas funcionalidades
                        </p>
                        <motion.button
                            className="px-10 py-5 bg-white text-[#003D7A] rounded-full font-bold text-lg hover:shadow-2xl transition-all"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Solicitar Cambio
                        </motion.button>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    )
}
