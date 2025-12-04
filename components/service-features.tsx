"use client"

import { motion } from 'framer-motion'
import ScrollReveal from './scroll-reveal'

interface Feature {
    icon: string
    title: string
    description: string
}

interface ServiceFeaturesProps {
    features: Feature[]
    title?: string
}

export default function ServiceFeatures({ features, title = "Características" }: ServiceFeaturesProps) {
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                {title && (
                    <ScrollReveal>
                        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16" style={{ color: '#004A8C' }}>
                            {title}
                        </h2>
                    </ScrollReveal>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <ScrollReveal key={index} delay={index * 0.1}>
                            <motion.div
                                className="group p-8 rounded-2xl bg-white border-2 border-gray-100 hover:border-[#004A8C]/30 transition-all duration-300"
                                whileHover={{
                                    y: -8,
                                    boxShadow: '0 20px 40px rgba(0, 74, 140, 0.1)',
                                }}
                            >
                                {/* Icon */}
                                <motion.div
                                    className="text-6xl mb-6"
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                >
                                    {feature.icon}
                                </motion.div>

                                {/* Title */}
                                <h3 className="text-xl font-bold mb-3" style={{ color: '#004A8C' }}>
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-600 leading-relaxed">
                                    {feature.description}
                                </p>

                                {/* Hover Line */}
                                <motion.div
                                    className="h-1 bg-gradient-to-r from-[#004A8C] to-[#0066CC] mt-4 rounded-full"
                                    initial={{ width: 0 }}
                                    whileHover={{ width: '100%' }}
                                    transition={{ duration: 0.3 }}
                                />
                            </motion.div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
