"use client"

import ScrollReveal from "@/components/scroll-reveal"
import ServiceTabs from "@/components/service-tabs"
import SpecsTable from "@/components/specs-table"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import { SERVICES_DATA } from "@/lib/services-data"

export default function GestionUsuariosPage() {
    const service = SERVICES_DATA.it.services.find(s => s.id === 13)!

    return (
        <div className="bg-white min-h-screen">
            {/* Split Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#00A3E0]/5 to-transparent pointer-events-none" />

                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <ScrollReveal>
                            <Link href="/#servicios-ti" className="inline-flex items-center gap-2 text-[#00A3E0] hover:text-[#0066CC] transition-colors mb-6 text-sm font-medium group">
                                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                                Volver a Gestión de TI
                            </Link>
                            <div className="inline-block px-4 py-2 bg-[#00A3E0]/10 text-[#00A3E0] rounded-full text-sm font-semibold mb-6">
                                Gestión de Usuarios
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
                                    Ver Servicios
                                </a>
                                <a href="#proceso" className="px-8 py-4 bg-white text-[#00A3E0] border border-[#00A3E0]/30 rounded-full font-bold hover:bg-[#00A3E0]/5 transition-all">
                                    Cómo Funciona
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
                                <img
                                    src="/it-user-management.png"
                                    alt="Gestión de Usuarios"
                                    className="w-full h-auto rounded-3xl shadow-2xl"
                                    onError={(e) => {
                                        // Fallback if image doesn't exist
                                        e.currentTarget.src = "/mockup-iphone.png" // Using existing fallback
                                    }}
                                />

                                {/* Floating Stats Cards */}
                                <motion.div
                                    className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-white/20"
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.6 }}
                                >
                                    <div className="text-4xl font-bold text-[#00A3E0]">24/7</div>
                                    <div className="text-sm text-gray-600 font-medium">Soporte Disponible</div>
                                </motion.div>

                                <motion.div
                                    className="absolute -top-6 -right-6 bg-[#003D7A] text-white p-6 rounded-2xl shadow-xl"
                                    initial={{ y: -20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.8 }}
                                >
                                    <div className="text-4xl font-bold">7</div>
                                    <div className="text-sm text-white/80 font-medium">Servicios Especializados</div>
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
                            <h2 className="text-3xl font-bold text-[#003D7A] mb-6">Gestión Integral</h2>
                            <p className="text-xl text-gray-600 leading-relaxed">
                                {service.longDescription}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                            {service.features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -5 }}
                                    className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all"
                                >
                                    <div className="bg-[#00A3E0]/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-[#00A3E0]">
                                        <CheckCircle2 size={24} />
                                    </div>
                                    <h3 className="font-bold text-gray-900 text-lg mb-2">{feature}</h3>
                                    <p className="text-gray-500 text-sm">Disponible para todos los colaboradores</p>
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
                                Catálogo de Servicios
                            </h2>
                            <div className="w-20 h-1 bg-[#00A3E0] mx-auto rounded-full" />
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <ServiceTabs services={service.subServices || []} color="#00A3E0" />
                    </ScrollReveal>
                </div>
            </section>

            {/* Specifications Table */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 max-w-6xl">
                    <ScrollReveal>
                        <h2 className="text-3xl font-bold mb-8 text-[#003D7A]">Especificaciones de Servicio</h2>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                            <SpecsTable services={service.subServices || []} color="#00A3E0" />
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Process Flow - Modern Cards */}
            <section id="proceso" className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <ScrollReveal>
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-[#003D7A] mb-4">Flujo de Atención</h2>
                            <p className="text-gray-600 text-lg">Proceso simplificado para tus solicitudes</p>
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-100 -z-10" />

                        {[
                            { step: "01", title: "Solicitud", desc: "Envía tu ticket por la plataforma" },
                            { step: "02", title: "Validación", desc: "Verificación de permisos y roles" },
                            { step: "03", title: "Ejecución", desc: "Procesamiento de la solicitud" },
                            { step: "04", title: "Entrega", desc: "Notificación y cierre de ticket" }
                        ].map((item, index) => (
                            <ScrollReveal key={index} delay={index * 0.1}>
                                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow text-center group">
                                    <div className="w-24 h-24 mx-auto bg-white rounded-full border-4 border-gray-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                        <div className="w-16 h-16 bg-[#00A3E0] rounded-full flex items-center justify-center text-white font-bold text-xl shadow-inner">
                                            {item.step}
                                        </div>
                                    </div>
                                    <h3 className="text-xl font-bold text-[#003D7A] mb-3">{item.title}</h3>
                                    <p className="text-gray-500">{item.desc}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
