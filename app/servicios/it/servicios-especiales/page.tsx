"use client"

import ScrollReveal from "@/components/scroll-reveal"
import ServiceTabs from "@/components/service-tabs"
import SpecsTable from "@/components/specs-table"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Lightbulb, Puzzle, Rocket } from "lucide-react"
import { SERVICES_DATA } from "@/lib/services-data"

export default function ServiciosEspecialesPage() {
    const service = SERVICES_DATA.it.services.find(s => s.id === 19)!

    return (
        <div className="bg-white min-h-screen">
            {/* Split Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden bg-white">
                {/* Abstract Creative Background */}
                <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-bl from-purple-50 to-transparent rounded-bl-[200px] pointer-events-none" />

                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <ScrollReveal>
                            <Link href="/#servicios-ti" className="inline-flex items-center gap-2 text-[#00A3E0] hover:text-[#0066CC] transition-colors mb-6 text-sm font-medium group">
                                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                                Volver a Gestión de TI
                            </Link>
                            <div className="inline-block px-4 py-2 bg-purple-100 text-purple-600 rounded-full text-sm font-semibold mb-6">
                                Innovación & Proyectos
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
                                <a href="#servicios" className="px-8 py-4 bg-purple-600 text-white rounded-full font-bold shadow-lg hover:shadow-purple-600/30 hover:scale-105 transition-all">
                                    Ver Proyectos
                                </a>
                                <a href="#solicitud" className="px-8 py-4 bg-white text-purple-600 border border-purple-200 rounded-full font-bold hover:bg-purple-50 transition-all">
                                    Iniciar Solicitud
                                </a>
                            </motion.div>
                        </ScrollReveal>

                        <div className="relative">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8 }}
                                className="relative z-10"
                            >
                                {/* Placeholder for Special Services */}
                                <img
                                    src="/it-special-services.png"
                                    alt="Servicios Especiales"
                                    className="w-full h-auto rounded-3xl shadow-2xl"
                                    onError={(e) => {
                                        e.currentTarget.src = "/popcorn-soda-combo.png" // Fallback
                                    }}
                                />

                                <motion.div
                                    className="absolute bottom-6 right-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-purple-100"
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.6 }}
                                >
                                    <div className="bg-purple-100 p-3 rounded-xl text-purple-600">
                                        <Lightbulb size={24} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-gray-500">Estado</div>
                                        <div className="text-xl font-bold text-purple-600">Innovando</div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <div className="max-w-4xl mx-auto text-center mb-16">
                            <h2 className="text-3xl font-bold text-[#003D7A] mb-6">Más allá del Soporte</h2>
                            <p className="text-xl text-gray-600 leading-relaxed">
                                {service.longDescription}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                            {service.features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -5 }}
                                    className="bg-purple-50 p-6 rounded-2xl border border-purple-100 hover:bg-white hover:shadow-lg transition-all group"
                                >
                                    <div className="bg-purple-200 w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-purple-700 group-hover:scale-110 transition-transform">
                                        <Puzzle size={24} />
                                    </div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-2">{feature}</h3>
                                    <p className="text-gray-500 text-sm">Soluciones a medida</p>
                                </motion.div>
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
                                Proyectos Especiales
                            </h2>
                            <p className="text-xl text-gray-600">Auditorías, capacitaciones y desarrollos únicos</p>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <ServiceTabs services={service.subServices || []} color="#9333EA" />
                    </ScrollReveal>
                </div>
            </section>

            {/* Specs Table */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <ScrollReveal>
                        <h2 className="text-3xl font-bold mb-8 text-[#003D7A]">Estimación de Tiempos</h2>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-purple-100">
                            <SpecsTable services={service.subServices || []} color="#9333EA" />
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* CTA */}
            <section id="solicitud" className="py-20 bg-[#003D7A] text-white">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <div className="inline-block p-4 bg-white/10 rounded-full mb-6">
                            <Rocket size={32} />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            ¿Tienes un requerimiento especial?
                        </h2>
                        <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
                            Cuéntanos tu necesidad y diseñaremos una solución TI para ti
                        </p>
                        <motion.button
                            className="px-12 py-5 bg-purple-600 text-white rounded-full font-bold text-lg hover:shadow-2xl hover:bg-white hover:text-purple-600 transition-all"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Solicitar Evaluación
                        </motion.button>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    )
}
