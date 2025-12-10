"use client"

import ScrollReveal from "@/components/scroll-reveal"
import ServiceTabs from "@/components/service-tabs"
import SpecsTable from "@/components/specs-table"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Shield, Lock, AlertTriangle, CheckCircle } from "lucide-react"
import { SERVICES_DATA } from "@/lib/services-data"

export default function SeguridadPage() {
    const service = SERVICES_DATA.it.services.find(s => s.id === 17)!

    return (
        <div className="bg-white min-h-screen">
            {/* Split Hero Section - Dark Security Theme */}
            <section className="relative pt-32 pb-20 overflow-hidden bg-slate-900 text-white">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-red-600/10 to-transparent pointer-events-none" />

                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <ScrollReveal>
                            <Link href="/#servicios-ti" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors mb-6 text-sm font-medium group">
                                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                                Volver a Gestión de TI
                            </Link>
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-600/20 text-red-500 rounded-full text-sm font-semibold mb-6 border border-red-600/30">
                                <Shield size={16} />
                                Ciberseguridad Activa
                            </div>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white leading-tight">
                                {service.title}
                            </h1>
                            <p className="text-xl md:text-2xl text-slate-300 mb-8 leading-relaxed">
                                {service.description}
                            </p>

                            <motion.div
                                className="flex flex-wrap gap-4"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                            >
                                <a href="#servicios" className="px-8 py-4 bg-red-600 text-white rounded-full font-bold shadow-lg hover:shadow-red-600/40 hover:scale-105 transition-all">
                                    Servicios de Protección
                                </a>
                                <a href="#reporte" className="px-8 py-4 bg-transparent text-white border border-white/30 rounded-full font-bold hover:bg-white/10 transition-all">
                                    Reportar Incidente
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
                                {/* Placeholder for Security */}
                                <img
                                    src="/it-security.png"
                                    alt="Seguridad Informática"
                                    className="w-full h-auto rounded-3xl shadow-2xl border border-white/10"
                                    onError={(e) => {
                                        e.currentTarget.src = "/digital-platform-dashboard-mockup.png" // Fallback
                                    }}
                                />

                                {/* Security Badge */}
                                <motion.div
                                    className="absolute -bottom-6 -right-6 bg-white text-slate-900 p-6 rounded-2xl shadow-xl flex items-center gap-4 border-l-4 border-green-500"
                                    initial={{ x: 20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.6 }}
                                >
                                    <div className="bg-green-100 p-3 rounded-full text-green-600">
                                        <CheckCircle size={24} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-gray-500">Estado de Seguridad</div>
                                        <div className="text-xl font-bold text-green-600">Protegido</div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content & Features */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <div className="max-w-4xl mx-auto text-center mb-16">
                            <h2 className="text-3xl font-bold text-slate-900 mb-6">Protección Integral</h2>
                            <p className="text-xl text-gray-600 leading-relaxed">
                                {service.longDescription}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                            {service.features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -5 }}
                                    className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-red-100 hover:shadow-lg transition-all group"
                                >
                                    <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                                        <Lock size={24} />
                                    </div>
                                    <h3 className="font-bold text-slate-900 text-lg mb-2">{feature}</h3>
                                    <p className="text-gray-500 text-sm">Seguridad garantizada por políticas corporativas</p>
                                </motion.div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Services Tabs */}
            <section id="servicios" className="py-20 bg-slate-50 relative">
                <div className="container mx-auto px-4 max-w-6xl">
                    <ScrollReveal>
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                                Catálogo de Seguridad
                            </h2>
                            <div className="w-20 h-1 bg-red-600 mx-auto rounded-full" />
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <ServiceTabs services={service.subServices || []} color="#DC2626" />
                    </ScrollReveal>
                </div>
            </section>

            {/* Specs Table */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-6xl">
                    <ScrollReveal>
                        <h2 className="text-3xl font-bold mb-8 text-slate-900">Niveles de Criticidad</h2>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">
                            <SpecsTable services={service.subServices || []} color="#DC2626" />
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Report Incident CTA */}
            <section id="reporte" className="py-20 bg-red-600 text-white">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <div className="inline-block p-4 bg-white/10 rounded-full mb-6 animate-pulse">
                            <AlertTriangle size={40} />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Reportar Incidente de Seguridad
                        </h2>
                        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
                            Si detectas una actividad sospechosa o phishing, repórtalo inmediatamente.
                        </p>
                        <motion.button
                            className="px-12 py-5 bg-white text-red-600 rounded-full font-bold text-lg hover:shadow-2xl transition-all uppercase tracking-wide"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            🚨 Reportar Ahora
                        </motion.button>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    )
}
