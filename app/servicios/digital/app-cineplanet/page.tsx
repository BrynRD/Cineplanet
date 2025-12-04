"use client"

import ScrollReveal from "@/components/scroll-reveal"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"

export default function AppCineplanetPage() {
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
                            Servicio Digital
                        </div>
                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 text-[#003D7A] leading-tight">
                            App Cineplanet
                        </h1>
                        <p className="text-2xl md:text-3xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                            Todo el cine al alcance de tu mano. Compra, canjea y disfruta sin filas.
                        </p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <motion.a
                                href="#descargar"
                                className="px-8 py-4 bg-[#003D7A] text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Descargar App
                            </motion.a>
                            <motion.a
                                href="#beneficios"
                                className="px-8 py-4 border-2 border-[#003D7A] text-[#003D7A] rounded-full font-bold text-lg hover:bg-[#003D7A] hover:text-white transition-all inline-block"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Conocer Más
                            </motion.a>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Compra Rápida */}
            <section id="beneficios" className="py-32 bg-gradient-to-b from-white to-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <div>
                                <div className="inline-block px-4 py-2 bg-[#003D7A]/10 text-[#003D7A] rounded-full text-sm font-semibold mb-6">
                                    Sin Filas
                                </div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Compra en Segundos
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Elige tu película, tus asientos favoritos y tus combos en menos de un minuto.
                                </p>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Cartelera actualizada en tiempo real
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Selección de butacas numeradas
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Pago seguro con tarjeta o billeteras digitales
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Tus entradas siempre en tu celular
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
                                <div className="aspect-[9/19] w-full max-w-sm mx-auto bg-gray-900 rounded-[3rem] shadow-2xl border-8 border-gray-800 relative overflow-hidden">
                                    {/* Mockup Screen */}
                                    <div className="absolute inset-0 bg-white">
                                        <div className="h-full w-full bg-gradient-to-b from-[#003D7A] to-[#001529] p-6 flex flex-col">
                                            <div className="w-full h-8 bg-white/10 rounded-full mb-8 mt-8"></div>
                                            <div className="w-3/4 h-8 bg-white/10 rounded-full mb-4"></div>
                                            <div className="flex gap-4 mb-8">
                                                <div className="w-24 h-32 bg-white/10 rounded-xl"></div>
                                                <div className="w-24 h-32 bg-white/10 rounded-xl"></div>
                                                <div className="w-24 h-32 bg-white/10 rounded-xl"></div>
                                            </div>
                                            <div className="mt-auto w-full h-16 bg-[#E91E8C] rounded-xl mb-8"></div>
                                        </div>
                                    </div>
                                    {/* Notch */}
                                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-6 bg-gray-800 rounded-b-xl"></div>
                                </div>
                            </motion.div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Promo Image Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <ScrollReveal>
                        <motion.div
                            className="relative w-full max-w-md mx-auto rounded-3xl shadow-2xl overflow-hidden"
                            whileHover={{ scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <div className="aspect-[4/5] relative">
                                <Image
                                    src="/app-cineplanet-promo.png"
                                    alt="App Cineplanet Promo"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </motion.div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Socio+ Integrado */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <motion.div
                                className="relative"
                                whileHover={{ scale: 1.02 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <div className="aspect-[9/19] w-full max-w-sm mx-auto bg-gray-900 rounded-[3rem] shadow-2xl border-8 border-gray-800 relative overflow-hidden">
                                    {/* Mockup Screen Socio+ */}
                                    <div className="absolute inset-0 bg-white">
                                        <div className="h-full w-full bg-gradient-to-b from-[#D4AF37] to-[#B4941F] p-6 flex flex-col items-center justify-center">
                                            <div className="w-24 h-24 rounded-full bg-white/20 mb-6 flex items-center justify-center text-4xl">👑</div>
                                            <div className="text-white text-2xl font-bold mb-2">Socio Oro</div>
                                            <div className="text-white/80 mb-8">Juan Pérez</div>
                                            <div className="w-full bg-white/20 h-40 rounded-xl mb-4 backdrop-blur-sm p-4">
                                                <div className="text-white text-sm mb-2">Puntos Disponibles</div>
                                                <div className="text-white text-4xl font-bold">1,250</div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Notch */}
                                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-6 bg-gray-800 rounded-b-xl"></div>
                                </div>
                            </motion.div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <div>
                                <div className="inline-block px-4 py-2 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full text-sm font-semibold mb-6">
                                    Fidelización
                                </div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Tus Beneficios Socio+
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Lleva tu tarjeta de socio siempre contigo. Acumula puntos y canjea recompensas desde la app.
                                </p>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Tarjeta digital QR para escanear
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Consulta de saldo de puntos y visitas
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Canje directo de premios y entradas
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Promociones exclusivas para la app
                                    </li>
                                </ul>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Dulcería Express */}
            <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
                        <ScrollReveal direction="left">
                            <div>
                                <div className="inline-block px-4 py-2 bg-[#E91E8C]/10 text-[#E91E8C] rounded-full text-sm font-semibold mb-6">
                                    Antojos al Instante
                                </div>
                                <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                    Dulcería Express
                                </h2>
                                <p className="text-2xl text-gray-600 mb-8 leading-relaxed">
                                    Compra tus combos favoritos desde la app y recógelos en la zona express sin hacer cola.
                                </p>
                                <ul className="space-y-4 mb-8">
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Menú completo de dulcería
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Personalización de combos
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Código QR para retiro rápido
                                    </li>
                                    <li className="flex items-center gap-3 text-lg text-gray-600">
                                        <span className="text-[#00A3E0] text-2xl">✓</span>
                                        Ofertas exclusivas en combos app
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
                                <div className="aspect-[9/19] w-full max-w-sm mx-auto bg-gray-900 rounded-[3rem] shadow-2xl border-8 border-gray-800 relative overflow-hidden">
                                    {/* Mockup Screen Dulcería */}
                                    <div className="absolute inset-0 bg-white">
                                        <div className="h-full w-full bg-gradient-to-b from-[#E91E8C] to-[#C2185B] p-6 flex flex-col">
                                            <div className="w-full h-48 bg-white/20 rounded-2xl mb-6 flex items-center justify-center text-6xl">🍿</div>
                                            <div className="text-white text-2xl font-bold mb-2">Combo Mega</div>
                                            <div className="text-white/80 mb-8">S/ 45.90</div>
                                            <div className="w-full h-12 bg-white rounded-full mt-auto mb-8 flex items-center justify-center text-[#E91E8C] font-bold">Agregar al Carrito</div>
                                        </div>
                                    </div>
                                    {/* Notch */}
                                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-6 bg-gray-800 rounded-b-xl"></div>
                                </div>
                            </motion.div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Descarga */}
            <section id="descargar" className="py-32 bg-white">
                <div className="container mx-auto px-4 text-center">
                    <ScrollReveal>
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[#003D7A]">
                                Descárgala Gratis
                            </h2>
                            <p className="text-2xl text-gray-600 mb-12">
                                Disponible para iOS y Android. Empieza a disfrutar de la mejor experiencia de cine.
                            </p>
                            <div className="flex flex-wrap gap-6 justify-center">
                                <motion.a
                                    href="#"
                                    className="flex items-center gap-4 px-8 py-4 bg-black text-white rounded-2xl hover:shadow-2xl transition-all"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <span className="text-4xl">🍎</span>
                                    <div className="text-left">
                                        <div className="text-xs">Consíguelo en el</div>
                                        <div className="text-xl font-bold">App Store</div>
                                    </div>
                                </motion.a>
                                <motion.a
                                    href="#"
                                    className="flex items-center gap-4 px-8 py-4 bg-black text-white rounded-2xl hover:shadow-2xl transition-all"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <span className="text-4xl">🤖</span>
                                    <div className="text-left">
                                        <div className="text-xs">DISPONIBLE EN</div>
                                        <div className="text-xl font-bold">Google Play</div>
                                    </div>
                                </motion.a>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    )
}
