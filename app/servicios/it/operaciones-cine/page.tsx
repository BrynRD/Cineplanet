"use client"

import ScrollReveal from "@/components/scroll-reveal"
import ServiceTabs from "@/components/service-tabs"
import SpecsTable from "@/components/specs-table"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Film, Play, AlertCircle } from "lucide-react"
import { SERVICES_DATA } from "@/lib/services-data"

export default function OperacionesCinePage() {
    const service = SERVICES_DATA.it.services.find(s => s.id === 15)!

    return (
        <div className="bg-white min-h-screen">
            {/* Split Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden bg-[#0a0a0a] text-white">
                <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-[#00A3E0]/20 to-transparent pointer-events-none" />

                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <ScrollReveal>
                            <Link href="/#servicios-ti" className="inline-flex items-center gap-2 text-[#00A3E0] hover:text-white transition-colors mb-6 text-sm font-medium group">
                                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                                Volver a Gestión de TI
                            </Link>
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#E91E8C]/20 text-[#E91E8C] rounded-full text-sm font-semibold mb-6 border border-[#E91E8C]/50">
                                <AlertCircle size={16} />
                                Servicio Crítico 24/7
                            </div>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white leading-tight">
                                {service.title}
                            </h1>
                            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
                                {service.description}
                            </p>

                            <motion.div
                                className="flex flex-wrap gap-4"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                <a href="#servicios" className="px-8 py-4 bg-[#00A3E0] text-white rounded-full font-bold shadow-lg hover:shadow-[#00A3E0]/30 hover:scale-105 transition-all">
                                    Catálogo Técnico
                                </a>
                                <a href="#proceso" className="px-8 py-4 bg-transparent text-white border border-white/30 rounded-full font-bold hover:bg-white/10 transition-all">
                                    Flujo Crítico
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
                                {/* Placeholder for Cinema Ops - Tech Theme */}
                                <img
                                    src="/it-cinema-operations.png"
                                    alt="Operaciones de Cine"
                                    className="w-full h-auto rounded-3xl shadow-2xl border border-white/10"
                                    onError={(e) => {
                                        e.currentTarget.src = "/corporate-event-conference-presentation.jpg"
                                    }}
                                />

                                {/* Floating Stats Cards */}
                                <motion.div
                                    className="absolute -bottom-6 -left-6 bg-black/80 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-[#E91E8C]/50"
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.6 }}
                                >
                                    <div className="flex items-center gap-3 mb-1">
                                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                        <span className="text-sm text-gray-400 font-medium">Estado del Sistema</span>
                                    </div>
                                    <div className="text-2xl font-bold text-white">Operativo 100%</div>
                                </motion.div>

                                <motion.div
                                    className="absolute -top-6 -right-6 bg-gradient-to-br from-[#00A3E0] to-[#0066CC] text-white p-6 rounded-2xl shadow-xl"
                                    initial={{ y: -20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.8 }}
                                >
                                    <div className="text-4xl font-bold mb-1">15</div>
                                    <div className="text-sm text-white/80 font-medium">Servicios Críticos</div>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Description Section with Cards */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <div className="max-w-4xl mx-auto text-center mb-16">
                            <h2 className="text-3xl font-bold text-[#003D7A] mb-6">Tecnología de Proyección</h2>
                            <p className="text-xl text-gray-600 leading-relaxed">
                                {service.longDescription}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                            {service.features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -5 }}
                                    className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group"
                                >
                                    <div className="bg-[#003D7A]/5 w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-[#003D7A] group-hover:bg-[#003D7A] group-hover:text-white transition-colors">
                                        <Film size={24} />
                                    </div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-2">{feature}</h3>
                                    <p className="text-gray-500 text-sm">Vital para la experiencia del cliente</p>
                                </motion.div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Interactive Services Tabs */}
            <section id="servicios" className="py-20 bg-white relative">
                <div className="container mx-auto px-4 max-w-6xl">
                    <ScrollReveal>
                        <div className="text-center mb-12">
                            <h2 className="text-4xl md:text-5xl font-bold text-[#003D7A] mb-4">
                                Servicios Especializados
                            </h2>
                            <div className="w-20 h-1 bg-[#E91E8C] mx-auto rounded-full" />
                            <p className="mt-4 text-gray-600">Gestión experta de cartelera, proyección y sonido</p>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <ServiceTabs services={service.subServices || []} color="#003D7A" />
                    </ScrollReveal>
                </div>
            </section>

            {/* Specifications Table */}
            <section className="py-20 bg-[#0a0a0a] text-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <ScrollReveal>
                        <h2 className="text-3xl font-bold mb-8 text-white">SLA y Prioridades</h2>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <div className="bg-white/5 rounded-3xl shadow-xl overflow-hidden border border-white/10">
                            <SpecsTable services={service.subServices || []} color="#E91E8C" />
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Process Flow - Critical Path */}
            <section id="proceso" className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <ScrollReveal>
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-[#003D7A] mb-4">Respuesta ante Incidentes</h2>
                            <p className="text-gray-600 text-lg">Protocolo de emergencia para interrupciones de función</p>
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
                        <div className="hidden md:block absolute top-10 left-0 w-full h-0.5 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 -z-10 opacity-30" />

                        {[
                            { step: "01", title: "Alerta", desc: "Reporte auto/manual", color: "bg-red-500" },
                            { step: "02", title: "Triaje", desc: "Clasificación inmediata", color: "bg-orange-500" },
                            { step: "03", title: "Acción", desc: "Intervención remota", color: "bg-yellow-500" },
                            { step: "04", title: "Solución", desc: "Restablecimiento", color: "bg-green-500" },
                            { step: "05", title: "Post", desc: "Análisis de causa", color: "bg-blue-500" }
                        ].map((item, index) => (
                            <ScrollReveal key={index} delay={index * 0.1}>
                                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-lg text-center group h-full flex flex-col items-center">
                                    <div className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg mb-4 ring-4 ring-white`}>
                                        <Play size={20} fill="currentColor" />
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                                    <p className="text-gray-500 text-sm">{item.desc}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
