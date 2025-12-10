"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import ScrollReveal from "@/components/scroll-reveal"
import { SERVICES_DATA } from "@/lib/services-data"
import { motion } from "framer-motion"
import Link from "next/link"

// Old SERVICES_DATA object kept for reference - can be removed
const _OLD_SERVICES_DATA = {
  core: {
    title: "Servicios Core",
    description: "Servicios esenciales que forman la experiencia principal del cliente",
    color: "#004A8C",
    services: [
      {
        id: 1,
        title: "Venta de Entradas",
        description: "Venta de boletos para funciones regulares y premium",
        longDescription:
          "Compra tus entradas para funciones regulares (2D, 3D, Prime, Premium) de forma rápida y segura. Disponible presencialmente en taquillas o en línea.",
        icon: "🎫",
        image: "/cinema-tickets-online-booking-digital.jpg",
        features: ["Boletos 2D y 3D", "Funciones Prime", "Funciones Premium", "Compra online 24/7", "Elige tu asiento", "Pagos seguros"],
        stats: ["100K entradas/mes", "Múltiples formatos", "Acceso digital"],
      },
      {
        id: 2,
        title: "Dulcería",
        description: "Venta de combos, snacks y productos en todos los locales",
        longDescription:
          "Explora nuestra completa selección de dulces, bebidas y snacks en todos nuestros locales. Desde clásicas palomitas hasta opciones gourmet. Combos diseñados para toda la familia.",
        icon: "🍿",
        image: "/cinema-popcorn-snacks-candy-premium.jpg",
        features: ["Palomitas frescas", "Bebidas heladas", "Dulces importados", "Combos familiares",],
        stats: ["50+ productos", "Recetas caseras", "En todos los cines"],
      },
      {
        id: 3,
        title: "Dulcería a Domicilio",
        description: "Envío de productos de confitería mediante apps",
        longDescription:
          "Disfruta de nuestros productos favoritos en la comodidad de tu hogar. Servicio de delivery de confitería mediante aplicaciones asociadas y canales digitales. Entrega rápida y segura.",
        icon: "🚚",
        image: "/food-delivery-cineplanet-popcorn-home.jpg",
        features: ["Entrega 24-48 horas", "Pedidos por app", "Promociones exclusivas delivery", "Envases reutilizables", "Rastreo en tiempo real"],
        stats: ["Lima metropolitana", "Pedido mínimo S/.25", "Apps asociadas"],
      },
      {
        id: 4,
        title: "Programa de Fidelización - Puntos Planet",
        description: "Acumula puntos y disfruta beneficios exclusivos",
        longDescription:
          "Únete a nuestro programa de fidelización con 4 niveles: Plata, Oro, Negro y Platino. Acumula puntos por cada compra, canjea productos y entradas, y disfruta beneficios y promociones exclusivas según tu nivel.",
        icon: "⭐",
        image: "/loyalty-program-rewards-membership-card.jpg",
        features: ["Nivel Plata", "Nivel Oro", "Nivel Negro", "Nivel Platino", "Acumulación de puntos", "Canje de entradas y productos", "Promociones exclusivas por nivel"],
        stats: ["4 niveles", "Puntos por compra", "Promociones exclusivas"],
      },
    ],
  },
  corporate: {
    title: "Servicios Corporativos",
    description: "Servicios diseñados para empresas y grupos",
    color: "#0066CC",
    services: [
      {
        id: 6,
        title: "Eventos Corporativos",
        description: "Conferencias y lanzamientos empresariales",
        longDescription:
          "Organiza tus eventos corporativos en nuestras instalaciones. Espacios versátiles, tecnología audiovisual avanzada y servicio personalizado.",
        icon: "🎤",
        image: "/corporate-event-conference-presentation.jpg",
        features: ["Salas equipadas", "Catering incluido", "Sonido profesional", "Asistencia técnica"],
        stats: ["Hasta 500 personas", "Tecnología 4K", "Estacionamiento"],
      },
      {
        id: 7,
        title: "Funciones Especiales",
        description: "Proyecciones privadas personalizadas",
        longDescription:
          "Experimenta cine privado con tu equipo o familia. Sala exclusiva, horarios flexibles y servicio premium.",
        icon: "🎞️",
        image: "/private-cinema-screening-exclusive-event.jpg",
        features: ["Sala privada 24/7", "Horarios flexibles", "Menú gourmet", "Proyector 4K"],
        stats: ["Hasta 100 personas", "Servicio VIP", "Áreas lounge"],
      },
      {
        id: 8,
        title: "Planet Fiesta",
        description: "Cumpleaños temáticos únicos",
        longDescription:
          "Celebra cumpleaños inolvidables. Sala privada, combos especiales, decoración y animación incluida.",
        icon: "🎉",
        image: "/birthday-party-kids-celebration-themes.jpg",
        features: ["Sala temática", "Paquete combos", "Animador incluido", "Decoración personalizada"],
        stats: ["Desde 15 personas", "Piscina de bolas", "Fotógrafo opcional"],
      },
      {
        id: 9,
        title: "Entradas & Combos",
        description: "Paquetes corporativos especiales",
        longDescription:
          "Acceso preferente a combos corporativos con descuentos escalonados. Ideal para empresas e instituciones.",
        icon: "📦",
        image: "/bulk-tickets-corporate-packages-discount.jpg",
        features: ["Descuento por volumen", "Facturación empresarial", "Asesoría dedicada", "Válido 12 meses"],
        stats: ["Desde 50 tickets", "Hasta 35% dto", "Sin comisión"],
      },
      {
        id: 10,
        title: "Publicidad en Salas",
        description: "Promociona tu marca en pantallas",
        longDescription:
          "Llega a miles de espectadores. Publicidad en pantallas pre-función, foyers y zonas estratégicas.",
        icon: "📺",
        image: "/advertising-screen-cinema-projection.jpg",
        features: ["50+ salas", "4K projection", "Alcance nacional", "Segmentación demográfica"],
        stats: ["2M+ espectadores/mes", "Pautaje flexible", "ROI comprobado"],
      },
      {
        id: 11,
        title: "Programa At Work",
        description: "Beneficios exclusivos corporativos",
        longDescription:
          "Programa de beneficios para colaboradores. Acceso a descuentos, entradas gratis y experiencias especiales.",
        icon: "💼",
        image: "/employee-benefits-rewards-program.jpg",
        features: ["Descuentos 20-30%", "Entradas gratis", "Acceso VIP", "Eventos exclusivos"],
        stats: ["50K+ colaboradores", "50+ empresas", "Vigencia anual"],
      },
      {
        id: 12,
        title: "Alquiler de Salas",
        description: "Espacios corporativos disponibles",
        longDescription:
          "Alquila nuestras salas para reuniones, capacitaciones y eventos. Equipadas con tecnología integral.",
        icon: "🏢",
        image: "/meeting-room-rental-corporate-space.jpg",
        features: ["WiFi de alta velocidad", "Videoconferencia 4K", "Catering available", "Parqueo incluido"],
        stats: ["Salas desde 20m²", "Horario 8am-10pm", "Reserva flexible"],
      },
    ],
  },
  technology: {
    title: "Servicios Tecnológicos",
    description: "Infraestructura y soluciones digitales",
    color: "#3399FF",
    services: [
      {
        id: 13,
        title: "Aplicativo Web",
        description: "Plataforma digital integral",
        longDescription:
          "Portal web completo para gestión de compras, reservas y consultas. Interfaz intuitiva, segura y disponible 24/7.",
        icon: "🌐",
        image: "/web-application-dashboard-technology.jpg",
        features: ["Responsive design", "SSL encryption", "API REST", "Analytics en tiempo real"],
        stats: ["1M+ usuarios/mes", "99.9% uptime", "Multiidioma"],
      },
      {
        id: 14,
        title: "Aplicativo Móvil",
        description: "Acceso desde tu dispositivo",
        longDescription:
          "Descarga nuestra app oficial. Compra entradas, revisa cartelera, recibe notificaciones y disfruta de ofertas exclusivas.",
        icon: "📱",
        image: "/mobile-app-ios-android-cinema.jpg",
        features: ["iOS y Android", "Compra con 1 tap", "Notificaciones push", "Historial de compras"],
        stats: ["500K+ descargas", "Rating 4.8★", "Offline mode"],
      },
      {
        id: 15,
        title: "Módulos Digitales",
        description: "Kioskos inteligentes de autoservicio",
        longDescription: "Compra sin intermediarios. Pantallas touchscreen intuitivas ubicadas en nuestras salas.",
        icon: "🖥️",
        image: "/self-service-kiosk-touchscreen.jpg",
        features: ["Pantalla 4K", "Reconocimiento facial", "Múltiples métodos de pago", "Generación de recibos"],
        stats: ["50+ ubicaciones", "2K transacciones/día", "Tiempo < 60s"],
      },
      {
        id: 16,
        title: "Telefonía VoIP",
        description: "Comunicaciones empresariales",
        longDescription:
          "Sistema telefónico de última generación. Llamadas claras, confiables y con integración completa de datos.",
        icon: "☎️",
        image: "/placeholder.svg?height=400&width=600",
        features: ["Calling plan ilimitado", "Video conferencia", "PBX inteligente", "Registro de llamadas"],
        stats: ["Oficinas 24/7", "Latencia < 50ms", "5000+ extensiones"],
      },
      {
        id: 17,
        title: "Cámaras IP",
        description: "Vigilancia y seguridad avanzada",
        longDescription: "Sistema de videovigilancia 24/7. Monitoreo de todas las áreas, grabación en alta definición.",
        icon: "📹",
        image: "/placeholder.svg?height=400&width=600",
        features: ["4K resolution", "Night vision", "Motion detection", "Cloud storage"],
        stats: ["200+ cámaras", "Almacenamiento 12 meses", "Alertas automáticas"],
      },
      {
        id: 18,
        title: "Intranet Corporativa",
        description: "Red interna de colaboración",
        longDescription:
          "Plataforma interna para comunicación entre equipos. Compartición de documentos y herramientas colaborativas.",
        icon: "🔗",
        image: "/placeholder.svg?height=400&width=600",
        features: ["Cartelera digital", "Sincronización de archivos", "Calendario compartido", "Sistema de tickets"],
        stats: ["5000+ usuarios", "100GB almacenamiento", "Integración SSO"],
      },
      {
        id: 19,
        title: "Cloud Computing",
        description: "Infraestructura en la nube",
        longDescription:
          "Soluciones escalables en la nube. Almacenamiento seguro, respaldo automático y acceso desde cualquier ubicación.",
        icon: "☁️",
        image: "/placeholder.svg?height=400&width=600",
        features: ["Auto-scaling", "Backup automático", "CDN global", "Disaster recovery"],
        stats: ["99.99% SLA", "Múltiples regiones", "Cumplimiento ISO 27001"],
      },
      {
        id: 20,
        title: "ERP",
        description: "Gestión empresarial integrada",
        longDescription:
          "Sistema integral de planificación de recursos. Finanzas, inventario, recursos humanos y más en una sola plataforma.",
        icon: "📊",
        image: "/placeholder.svg?height=400&width=600",
        features: [
          "Módulos integrados",
          "Reportes personalizados",
          "Automatización de procesos",
          "Auditoría integrada",
        ],
        stats: ["20+ módulos", "Multiusuario", "Integración terceros"],
      },
      {
        id: 21,
        title: "Business Intelligence",
        description: "Análisis avanzado de datos",
        longDescription:
          "Visualización y análisis de datos en tiempo real. Dashboards interactivos para toma de decisiones.",
        icon: "📈",
        image: "/placeholder.svg?height=400&width=600",
        features: ["Dashboards interactivos", "Reportes automáticos", "Predicción con IA", "Exportación múltiple"],
        stats: ["100+ KPIs", "Análisis en tiempo real", "Machine learning"],
      },
      {
        id: 22,
        title: "Internet de las Cosas",
        description: "Dispositivos conectados inteligentes",
        longDescription:
          "Automatización de procesos mediante IoT. Control inteligente de temperatura, iluminación y seguridad.",
        icon: "🤖",
        image: "/placeholder.svg?height=400&width=600",
        features: ["Sensores inteligentes", "Automatización ambiental", "Control remoto", "Consumo energético"],
        stats: ["1000+ dispositivos", "Ahorro 30% energía", "Integración app mobile"],
      },
      {
        id: 23,
        title: "Gestión de TI",
        description: "Soporte y mantenimiento completo",
        longDescription:
          "Equipo dedicado de soporte técnico. Mantenimiento preventivo, actualizaciones y resolución rápida.",
        icon: "🔧",
        image: "/placeholder.svg?height=400&width=600",
        features: ["Soporte 24/7", "Respuesta < 4 horas", "Mantenimiento preventivo", "Ticket tracking"],
        stats: ["Tiempo de respuesta 99%", "Satisfacción 98%", "SLA garantizado"],
      },
    ],
  },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Minimalista con gradiente sutil */}
      <section className="relative pt-40 pb-28 bg-gradient-to-b from-gray-50/50 to-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(0,61,122,0.03),transparent_50%)]" />
        <div className="container mx-auto px-4 text-center max-w-6xl relative z-10">
          <ScrollReveal>
            <motion.div 
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#003D7A]/10 to-[#00A3E0]/10 backdrop-blur-sm text-[#003D7A] rounded-full text-sm font-semibold mb-8 border border-[#003D7A]/10"
              whileHover={{ scale: 1.05 }}
            >
              <span className="w-2 h-2 rounded-full bg-[#00A3E0] animate-pulse" />
              Catálogo de Servicios
            </motion.div>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 bg-gradient-to-br from-[#003D7A] via-[#004A8C] to-[#00A3E0] bg-clip-text text-transparent leading-tight">
              Servicios Cineplanet
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-6 max-w-4xl mx-auto leading-relaxed font-light">
              Explora todos nuestros servicios: venta de entradas, dulcería, eventos corporativos, soluciones digitales y gestión tecnológica.
            </p>
            <p className="text-base text-gray-500 max-w-2xl mx-auto">
              Haz clic en cualquier servicio para conocer más detalles
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Servicios por Categoría */}
      <div className="container mx-auto px-4 pb-32">
        {Object.entries(SERVICES_DATA).map(([key, category], categoryIndex) => {
          const sectionId = key === 'core' ? 'servicios-core' :
            key === 'corporate' ? 'servicios-corporativos' :
              key === 'digital' ? 'servicios-digitales' :
                'servicios-ti';
          return (
            <section key={key} id={sectionId} className="mb-40 scroll-mt-24">
              <ScrollReveal delay={categoryIndex * 0.1}>
                <div className="mb-16 text-center relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-100/50 to-transparent h-px top-0" />
                  <motion.div
                    className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4 border"
                    style={{ 
                      backgroundColor: `${category.color}10`,
                      color: category.color,
                      borderColor: `${category.color}20`
                    }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {key.toUpperCase()}
                  </motion.div>
                  <h2 className="text-5xl lg:text-6xl font-bold mb-5 text-[#003D7A] tracking-tight">
                    {category.title}
                  </h2>
                  <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">{category.description}</p>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                {category.services.map((service, index) => (
                  <ScrollReveal key={service.id} delay={index * 0.08}>
                    <Link href={service.href}>
                      <motion.div
                        className="group relative bg-white rounded-3xl p-8 border border-gray-100 hover:border-transparent transition-all duration-500 h-full cursor-pointer overflow-hidden"
                        style={{
                          boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
                        }}
                        whileHover={{
                          boxShadow: `0 24px 48px ${category.color}12`,
                          y: -12,
                        }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      >
                        {/* Gradiente decorativo superior */}
                        <div 
                          className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          style={{
                            background: `linear-gradient(90deg, ${category.color}, transparent)`,
                          }}
                        />

                        {/* Icono con fondo circular sutil */}
                        <div className="relative mb-6">
                          <div 
                            className="absolute inset-0 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                            style={{ backgroundColor: category.color }}
                          />
                          <motion.div
                            className="text-6xl inline-block relative z-10"
                            whileHover={{ scale: 1.15, rotate: 8 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          >
                            {service.icon}
                          </motion.div>
                        </div>

                        {/* Badge de stats (opcional) */}
                        {service.stats && service.stats.length > 0 && (
                          <div 
                            className="absolute top-6 right-6 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm"
                            style={{
                              backgroundColor: `${category.color}15`,
                              color: category.color,
                            }}
                          >
                            {service.stats[0]}
                          </div>
                        )}

                        {/* Título */}
                        <h3
                          className="text-2xl font-bold mb-3 group-hover:text-[#003D7A] transition-colors leading-tight"
                          style={{ color: category.color }}
                        >
                          {service.title}
                        </h3>

                        {/* Descripción */}
                        <p className="text-gray-600 leading-relaxed mb-6 text-base font-light">
                          {service.description}
                        </p>

                        {/* CTA con arrow animado */}
                        <motion.div
                          className="inline-flex items-center gap-2 text-sm font-semibold"
                          style={{ color: category.color }}
                          initial={{ opacity: 0.7, x: 0 }}
                          whileHover={{ opacity: 1, x: 5 }}
                        >
                          Ver detalles
                          <motion.span
                            animate={{ x: [0, 4, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                          >
                            →
                          </motion.span>
                        </motion.div>

                        {/* Hover gradient overlay */}
                        <div
                          className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                          style={{
                            background: `radial-gradient(circle at top right, ${category.color}08, transparent 70%)`,
                          }}
                        />
                      </motion.div>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
            </section>
          )
        })
        }
      </div>

      <Footer />
    </main>
  )
}
