"use client"

import { useEffect } from "react"

interface ServiceModalProps {
  service: {
    id: number
    title: string
    description: string
    longDescription: string
    icon: string
    image?: string
    features?: string[]
    stats?: string[]
  }
  onClose: () => void
}

export default function ServiceModal({ service, onClose }: ServiceModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKeyDown)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = "auto"
    }
  }, [onClose])

  return (
    <>
      {/* Glassmorphism Backdrop */}
      <div
        className="fixed inset-0 backdrop-blur-md z-40 animate-fade-in"
        style={{ background: 'rgba(0, 74, 140, 0.9)' }}
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-scale-in">
        <div className="bg-white rounded-3xl max-w-5xl w-full shadow-2xl max-h-[95vh] overflow-y-auto relative border-2 border-gray-200">

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-12 h-12 rounded-full text-white flex items-center justify-center transition-smooth z-20 hover:rotate-90 hover:scale-110 shadow-lg"
            style={{ background: '#004A8C' }}
            aria-label="Cerrar modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 relative">
            {/* Left Side - Content */}
            <div className="p-10 md:p-14 flex flex-col justify-center bg-white relative overflow-hidden">


              {/* Icon */}
              <div className="relative z-10 text-7xl mb-8 animate-bounce-in inline-block" style={{ animationDuration: "1.5s" }}>
                <div className="relative">
                  {service.icon}

                </div>
              </div>

              {/* Title */}
              <h2 className="relative z-10 text-4xl md:text-5xl font-bold mb-5 leading-tight" style={{ color: '#004A8C' }}>
                {service.title}
              </h2>

              {/* Short Description */}
              <p className="relative z-10 text-lg mb-8 font-semibold" style={{ color: '#0066CC' }}>
                {service.description}
              </p>

              {/* Decorative Divider */}
              <div className="relative z-10 h-1 w-24 rounded-full mb-8" style={{ background: '#004A8C' }} />

              {/* Long Description */}
              <p className="relative z-10 text-base text-gray-700 leading-relaxed mb-8">
                {service.longDescription}
              </p>

              {/* Stats - Premium Pills */}
              {service.stats && service.stats.length > 0 && (
                <div className="relative z-10 flex flex-wrap gap-3 mb-8">
                  {service.stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="px-5 py-2.5 rounded-full transition-smooth hover:scale-105 hover:shadow-lg animate-fade-in"
                      style={{
                        animationDelay: `${idx * 0.1}s`,
                        border: '2px solid #004A8C',
                        background: 'white'
                      }}
                    >
                      <p className="text-sm font-bold" style={{ color: '#004A8C' }}>
                        {stat}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Side - Image */}
            <div className="relative min-h-96 lg:min-h-auto overflow-hidden" style={{ background: '#ffffff' }}>
              {service.image && (
                <div className="w-full h-full flex items-center justify-center  p-10 relative">
                  <div className="relative w-full h-full">
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      className="w-full h-full object-cover rounded-2xl shadow-2xl transform hover:scale-105 transition-smooth"
                    />
                    {/* No overlay */}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Features Section */}
          {service.features && service.features.length > 0 && (
            <div className="border-t-2 border-gray-100 p-10 md:p-14 bg-white">
              <h3 className="font-bold text-3xl mb-10" style={{ color: '#004A8C' }}>
                ¿Qué incluye este servicio?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {service.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-white transition-smooth hover:shadow-lg hover:-translate-y-1 animate-fade-in-up group"
                    style={{
                      animationDelay: `${idx * 0.05}s`,
                      border: '2px solid white'
                    }}
                  >
                    <span className="text-2xl flex-shrink-0 mt-0.5 transform group-hover:scale-125 transition-smooth">
                      ✨
                    </span>
                    <span className="text-gray-700 font-medium leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA Section */}
          <div className="border-t-2 border-gray-100 p-10 md:p-14 bg-white">
            <button
              className="relative w-full py-5 px-8 rounded-2xl font-bold text-white text-lg transition-smooth hover:shadow-2xl hover:scale-105 transform overflow-hidden group"
              style={{
                background: "#004A8C",
              }}
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative z-10">Solicitar más información</span>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
