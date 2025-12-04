"use client"

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface ServiceCTAProps {
    title?: string
    description?: string
    children?: ReactNode
}

export default function ServiceCTA({
    title = "¿Listo para comenzar?",
    description = "Ponte en contacto con nosotros y te ayudaremos a encontrar la solución perfecta para tus necesidades.",
    children,
}: ServiceCTAProps) {
    return (
        <section className="py-24 bg-gradient-to-br from-[#004A8C] to-[#0066CC] relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h2
                        className="text-4xl md:text-5xl font-bold text-white mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        {title}
                    </motion.h2>

                    <motion.p
                        className="text-xl text-white/90 mb-10"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        {description}
                    </motion.p>

                    <motion.div
                        className="flex flex-wrap justify-center gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        {children || (
                            <motion.button
                                className="px-8 py-4 bg-white text-[#004A8C] rounded-full font-bold text-lg hover:shadow-2xl transition-all"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Contáctanos
                            </motion.button>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
