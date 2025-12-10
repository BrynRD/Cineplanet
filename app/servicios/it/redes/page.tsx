"use client"

import ScrollReveal from "@/components/scroll-reveal"
import ServiceTabs from "@/components/service-tabs"
import SpecsTable from "@/components/specs-table"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Wifi, Server, Activity } from "lucide-react"
import { SERVICES_DATA } from "@/lib/services-data"

export default function RedesPage() {
    const service = SERVICES_DATA.it.services.find(s => s.id === 18)!

    return (
        <div className="bg-white min-h-screen">
            {/* Split Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden bg-white">
                <div className="absolute top-0 right-0 w-2/3 h-full bg-[#00A3E0]/5 skew-x-12 origin-top-right transform translate-x-1/4 pointer-events-none" />

                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <ScrollReveal>
                            <Link href="/#servicios-ti" className="inline-flex items-center gap-2 text-[#00A3E0] hover:text-[#0066CC] transition-colors mb-6 text-sm font-medium group">
                                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                                Volver a Gestión de TI
                            </Link>
                            <div className="inline-block px-4 py-2 bg-[#00A3E0]/10 text-[#00A3E0] rounded-full text-sm font-semibold mb-6">
                                Infraestructura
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
                                    Ver Conectividad
                                </a>
                                <a href="#reporte" className="px-8 py-4 bg-white text-[#00A3E0] border border-[#00A3E0]/30 rounded-full font-bold hover:bg-[#00A3E0]/5 transition-all">
                                    Reportar Falla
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
                                {/* Placeholder for Networks */}
                                <img
                                    src="/it-networks.png"
                                    alt="Redes y Comunicaciones"
                                    className="w-full h-auto rounded-3xl shadow-2xl"
                                    onError={(e) => {
                                        e.currentTarget.src = "/digital-platform-dashboard-mockup.png" // Fallback
                                    }}
                                />

                                <motion.div
                                    className="absolute top-10 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4"
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.6 }}
                                >
                                    <div className="bg-[#00A3E0] p-3 rounded-full text-white animate-pulse">
                                        <Wifi size={24} />
                                    </div>
                                    <div>
                                        <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">Conectividad</div>
                                        <div className="text-lg font-bold text-gray-900">Estable</div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features w/ Icons */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <div className="max-w-4xl mx-auto text-center mb-16">
                            <h2 className="text-3xl font-bold text-[#003D7A] mb-6">Infraestructura Robusta</h2>
                            <p className="text-xl text-gray-600 leading-relaxed">
                                {service.longDescription}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                            {service.features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -5 }}
                                    className="bg-white p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all group"
                                >
                                    <div className="bg-[#00A3E0]/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-[#00A3E0] group-hover:scale-110 transition-transform">
                                        <Server size={24} />
                                    </div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-2">{feature}</h3>
                                </motion.div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Services Tabs */}
            <section id="servicios" className="py-20 bg-white relative">
                <div className="container mx-auto px-4 max-w-6xl">
                    <ScrollReveal>
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold text-[#003D7A] mb-4">
                                Servicios de Red
                            </h2>
                            <p className="text-xl text-gray-600">Conectividad corporativa para cine y oficinas</p>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <ServiceTabs services={service.subServices || []} color="#00A3E0" />
                    </ScrollReveal>
                </div>
            </section>

            {/* Specs Table */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 max-w-6xl">
                    <ScrollReveal>
                        <h2 className="text-3xl font-bold mb-8 text-[#003D7A]">Garantía de Servicio (SLA)</h2>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200">
                            <SpecsTable services={service.subServices || []} color="#00A3E0" />
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* CTA */}
            <section id="reporte" className="py-20 bg-[#003D7A] text-white">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <div className="inline-block p-4 bg-white/10 rounded-full mb-6">
                            <Activity size={32} />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            ¿Problemas de Conexión?
                        </h2>
                        <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
                            Reporta caídas de red o lentitud en el servicio para atención inmediata
                        </p>
                        <motion.button
                            className="px-12 py-5 bg-[#00A3E0] text-white rounded-full font-bold text-lg hover:shadow-2xl hover:bg-white hover:text-[#00A3E0] transition-all"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Reportar Falla de Red
                        </motion.button>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    )
}
