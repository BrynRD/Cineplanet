"use client"

import { Search, User, HelpCircle } from "lucide-react"
import Image from "next/image"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 animate-fade-in" style={{ background: 'rgba(0, 74, 140, 0.95)' }}>
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-14 h-14 flex items-center justify-center transition-smooth group-hover:scale-110">
            <Image
              src="/Cineplanet_logo_actual.svg"
              alt="Cineplanet Logo"
              width={56}
              height={56}
              className="w-full h-full animate-float"
              priority
            />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            cineplanet
          </h1>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-6 flex-1 ml-12">
          {[
            { label: "Servicios Core", href: "/#servicios-core" },
            { label: "Servicios Corporativos", href: "/#servicios-corporativos" },
            { label: "Servicios Digitales", href: "/#servicios-digitales" },
            { label: "Gestión de TI", href: "/#servicios-ti" },
            { label: "Contacto", href: "#contacto" }
          ].map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className="relative text-sm font-medium text-white/80 hover:text-white transition-smooth group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={(e) => {
                if (item.href.startsWith('/#')) {
                  e.preventDefault();
                  const id = item.href.substring(2);
                  const element = document.getElementById(id);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }
              }}
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-500" />
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button
            className="p-2.5 rounded-xl hover:bg-white/10 transition-smooth text-white/80 hover:text-white animate-scale-in"
            aria-label="Buscar"
          >
            <Search size={20} />
          </button>
          <button
            className="p-2.5 rounded-xl hover:bg-white/10 transition-smooth text-white/80 hover:text-white animate-scale-in"
            aria-label="Usuario"
            style={{ animationDelay: "0.1s" }}
          >
            <User size={20} />
          </button>
          <button
            className="relative flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-white transition-smooth hover:shadow-xl hover:scale-105 overflow-hidden group animate-bounce-in"
            style={{
              background: "#004A8C",
              animationDelay: "0.2s"
            }}
            aria-label="Ayuda"
          >
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <HelpCircle size={18} className="relative z-10" />
            <span className="hidden sm:inline text-sm relative z-10">Ayuda</span>
          </button>
        </div>
      </div>
    </header>
  )
}
