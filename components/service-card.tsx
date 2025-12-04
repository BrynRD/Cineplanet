"use client"

import { motion } from "framer-motion"
import { useState, useRef } from "react"
import Link from "next/link"
import type { Service } from "@/lib/services-data"

interface ServiceCardProps {
  service: Service
  category: "core" | "corporate" | "digital"
  categoryColor: string
}

export default function ServiceCard({ service, category, categoryColor }: ServiceCardProps) {
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateXValue = ((y - centerY) / centerY) * -10
    const rotateYValue = ((x - centerX) / centerX) * 10
    setRotateX(rotateXValue)
    setRotateY(rotateYValue)
  }

  const handleMouseLeave = () => {
    setRotateX(0)
    setRotateY(0)
  }

  // Generate URL based on category and title
  const slug = service.title.toLowerCase().replace(/ /g, "-").replace(/[^a-z0-9-]/g, "")
  const categorySlug = category === "corporate" ? "corporativos" : category === "digital" ? "digitales" : category
  const serviceUrl = `/servicios/${categorySlug}/${slug}`

  return (
    <Link href={serviceUrl}>
      <motion.div
        ref={cardRef}
        className="group relative h-full bg-white rounded-2xl p-8 cursor-pointer overflow-hidden"
        style={{
          transformStyle: "preserve-3d",
          perspective: "1000px",
          boxShadow: `0 10px 30px ${categoryColor}20`,
        }}
        animate={{
          rotateX,
          rotateY,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: 1.02 }}
      >
        {/* Gradient border effect */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `linear-gradient(135deg, ${categoryColor}40, ${categoryColor}20)`,
            filter: "blur(8px)",
          }}
        />

        <div className="relative z-10">
          {/* Icon with shimmer effect */}
          <motion.div
            className="text-6xl mb-6 inline-block"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            {service.icon}
          </motion.div>

          {/* Title */}
          <h3
            className="text-2xl font-bold mb-4 group-hover:text-[#0066CC] transition-colors"
            style={{ color: categoryColor }}
          >
            {service.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>

          {/* CTA Button */}
          <motion.div
            className="inline-flex items-center gap-2 text-sm font-semibold"
            style={{ color: categoryColor }}
            initial={{ opacity: 0.7, x: 0 }}
            whileHover={{ opacity: 1, x: 5 }}
          >
            Ver detalles
            <span>→</span>
          </motion.div>
        </div>
      </motion.div>
    </Link>
  )
}
