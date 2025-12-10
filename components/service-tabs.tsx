"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { SubService } from "@/lib/services-data"

interface ServiceTabsProps {
    services: SubService[]
    color?: string
}

export default function ServiceTabs({ services, color = "#00A3E0" }: ServiceTabsProps) {
    const [activeTab, setActiveTab] = useState(0)

    return (
        <div className="w-full">
            {/* Tab Headers */}
            <div className="flex flex-wrap gap-2 mb-8 justify-center">
                {services.map((service, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveTab(index)}
                        className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeTab === index
                                ? "text-white shadow-lg scale-105"
                                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                        style={{
                            backgroundColor: activeTab === index ? color : undefined,
                        }}
                    >
                        {service.name}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200"
                >
                    <h3 className="text-3xl font-bold mb-4" style={{ color }}>
                        {services[activeTab].name}
                    </h3>
                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                        {services[activeTab].description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        {services[activeTab].sla && (
                            <div className="bg-gray-50 rounded-xl p-4">
                                <div className="text-sm text-gray-500 mb-1">SLA</div>
                                <div className="text-xl font-bold text-gray-900">
                                    {services[activeTab].sla}
                                </div>
                            </div>
                        )}
                        {services[activeTab].priority && (
                            <div className="bg-gray-50 rounded-xl p-4">
                                <div className="text-sm text-gray-500 mb-1">Prioridad</div>
                                <div className="text-xl font-bold" style={{ color }}>
                                    {services[activeTab].priority}
                                </div>
                            </div>
                        )}
                    </div>

                    {services[activeTab].features && services[activeTab].features!.length > 0 && (
                        <div>
                            <h4 className="text-xl font-bold mb-4 text-gray-900">Características</h4>
                            <ul className="space-y-3">
                                {services[activeTab].features!.map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-gray-600">
                                        <span className="text-2xl" style={{ color }}>✓</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    )
}
