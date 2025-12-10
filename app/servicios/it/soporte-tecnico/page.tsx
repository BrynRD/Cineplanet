"use client"

import ScrollReveal from "@/components/scroll-reveal"
import ServiceTabs from "@/components/service-tabs"
import SpecsTable from "@/components/specs-table"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { SERVICES_DATA } from "@/lib/services-data"

export default function SoporteTecnicoPage() {
    const service = SERVICES_DATA.it.services.find(s => s.id === 14)!

    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-white">
                <div className="container mx-auto px-4 text-center max-w-5xl">
                    <ScrollReveal>
                        <Link href="/" className="inline-flex items-center gap-2 text-[#00A3E0] hover:text-[#0066CC] transition-colors mb-6 text-sm font-medium">
                            <ArrowLeft size={16} />
                            Volver al Catálogo
                        </Link>
                        <div className="inline-block px-4 py-2 bg-[#00A3E0]/10 text-[#00A3E0] rounded-full text-sm font-semibold mb-6 ml-4">
                            Gestión de TI
                        </div>
                        <div className="text-6xl mb-6">{service.icon}</div>
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 text-[#003D7A] leading-tight">
                            {service.title}
                        </h1>
                        <p className="text-2xl md:text-3xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                            {service.description}
                        </p>

                        {/* Stats */}
                        <div className="flex flex-wrap gap-8 justify-center mb-12">
                            {service.stats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-3xl font-bold text-[#00A3E0]">{stat}</div>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Description Section */}
            <section className="py-20 bg-gradient-to-b from-white to-gray-50">
                <div className="container mx-auto px-4 max-w-4xl">
                    <ScrollReveal>
                        <p className="text-xl text-gray-600 leading-relaxed mb-8">
                            {service.longDescription}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {service.features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm">
                                    <span className="text-[#00A3E0] text-2xl">✓</span>
                                    <span className="text-gray-700">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Services Tabs */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <ScrollReveal>
                        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#003D7A]">
                            Servicios Disponibles
                        </h2>
                        <p className="text-center text-xl text-gray-600 mb-12">
                            Explora los {service.subServices?.length} servicios de soporte técnico
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <ServiceTabs services={service.subServices || []} color="#00A3E0" />
                    </ScrollReveal>
                </div>
            </section>

            {/* Specifications Table */}
            <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <ScrollReveal>
                        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#003D7A]">
                            Especificaciones Técnicas
                        </h2>
                        <p className="text-center text-xl text-gray-600 mb-12">
                            Tiempos de respuesta y niveles de prioridad
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                            <SpecsTable services={service.subServices || []} color="#00A3E0" />
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Process Flow */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-5xl">
                    <ScrollReveal>
                        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#003D7A]">
                            Proceso de Atención
                        </h2>
                        <p className="text-center text-xl text-gray-600 mb-12">
                            Cómo atendemos tus incidentes técnicos
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <div className="bg-gradient-to-r from-[#00A3E0]/10 to-[#0066CC]/10 rounded-2xl p-8">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                {[
                                    { step: "1", title: "Reporte", desc: "Reporta el incidente vía ticket" },
                                    { step: "2", title: "Diagnóstico", desc: "Análisis del problema técnico" },
                                    { step: "3", title: "Resolución", desc: "Solución remota o presencial" },
                                    { step: "4", title: "Cierre", desc: "Verificación y cierre del ticket" }
                                ].map((item, index) => (
                                    <div key={index} className="text-center">
                                        <div className="w-16 h-16 rounded-full bg-[#00A3E0] text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                                            {item.step}
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                                        <p className="text-gray-600">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-b from-white to-gray-100">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#003D7A]">
                            ¿Necesitas soporte técnico?
                        </h2>
                        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
                            Nuestro equipo está listo para resolver tus problemas técnicos
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <motion.a
                                href="#"
                                className="px-10 py-5 bg-[#00A3E0] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Reportar Incidente
                            </motion.a>
                            <motion.a
                                href="#"
                                className="px-10 py-5 border-2 border-[#00A3E0] text-[#00A3E0] rounded-full font-bold text-lg hover:bg-[#00A3E0] hover:text-white transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Ver Guías
                            </motion.a>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    )
}
