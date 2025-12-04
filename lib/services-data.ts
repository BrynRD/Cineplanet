export interface Service {
    id: number
    title: string
    description: string
    longDescription: string
    icon: string
    image: string
    features: string[]
    stats: string[]
    href: string
}

export interface ServiceCategory {
    title: string
    description: string
    color: string
    services: Service[]
}

export interface ServicesData {
    core: ServiceCategory
    corporate: ServiceCategory
    digital: ServiceCategory
}

export const SERVICES_DATA: ServicesData = {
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
                href: "/servicios/core/venta-entradas"
            },
            {
                id: 2,
                title: "Dulcería",
                description: "Venta de combos, snacks y productos en todos los locales",
                longDescription:
                    "Explora nuestra completa selección de dulces, bebidas y snacks en todos nuestros locales. Desde clásicas palomitas hasta opciones gourmet. Combos diseñados para toda la familia.",
                icon: "🍿",
                image: "/cinema-popcorn-snacks-candy-premium.jpg",
                features: ["Palomitas frescas", "Bebidas heladas", "Dulces importados", "Combos familiares", "Snacks saludables", "Opciones veganas"],
                stats: ["50+ productos", "Recetas caseras", "En todos los cines"],
                href: "/servicios/core/dulceria"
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
                href: "/servicios/core/delivery"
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
                href: "/servicios/core/socio-mas"
            },
        ],
    },
    corporate: {
        title: "Servicios Corporativos",
        description: "Servicios diseñados para empresas y grupos",
        color: "#0066CC",
        services: [
            {
                id: 5,
                title: "Eventos",
                description: "Alquiler de salas para juegos, conferencias y streaming",
                longDescription:
                    "Organiza eventos corporativos únicos. Alquiler de nuestras salas para juegos en línea, lanzamientos de productos, conferencias, reuniones empresariales. Con tecnología de streaming desde el cine a cualquier lugar del mundo.",
                icon: "🎤",
                image: "/corporate-event-conference-presentation.jpg",
                features: ["Salas equipadas para gaming", "Lanzamientos de productos", "Conferencias empresariales", "Reuniones corporativas", "Streaming a cualquier ubicación", "Asistencia técnica 24/7"],
                stats: ["Hasta 500 personas", "Streaming HD", "Tecnología de punta"],
                href: "/servicios/corporate/eventos"
            },
            {
                id: 6,
                title: "Funciones Especiales",
                description: "Salas exclusivas para invitados con contenido personalizado",
                longDescription:
                    "Ofrece a tus invitados una experiencia cinematográfica única. Salas exclusivas con películas en estreno, contenido corporativo o cualquier material audiovisual. Perfecto para eventos corporativos, premieres y presentaciones VIP.",
                icon: "🎞️",
                image: "/private-cinema-screening-exclusive-event.jpg",
                features: ["Sala privada exclusiva", "Películas en estreno", "Contenido personalizado", "Horarios flexibles", "Servicio premium incluido"],
                stats: ["Hasta 100 personas", "Servicio VIP", "Disponibilidad 24/7"],
                href: "/servicios/corporate/funciones-especiales"
            },
            {
                id: 7,
                title: "Entradas y Combos Corporativos",
                description: "Productos diferenciados para colaboradores o clientes",
                longDescription:
                    "Accede a paquetes corporativos especiales. Entradas y combos con precios diferenciados diseñados para empresas. Ideal para beneficios de colaboradores o regalos para clientes. Facturación empresarial disponible.",
                icon: "📦",
                image: "/bulk-tickets-corporate-packages-discount.jpg",
                features: ["Precios corporativos", "Facturación empresarial", "Combos personalizados", "Válido 12 meses", "Sin comisiones", "Gestión online"],
                stats: ["Desde 50 entradas", "Hasta 30% dto", "Renovación anual"],
                href: "/servicios/corporate/entradas-combos"
            },
            {
                id: 8,
                title: "Planet Fiesta",
                description: "Cumpleaños corporativos con sala exclusiva y combos",
                longDescription:
                    "Celebra cumpleaños corporativos inolvidables. Servicio completo con sala exclusiva, combos especiales, opción de videojuegos, y saludo especial personalizado. Perfecto para team building y eventos de integración.",
                icon: "🎉",
                image: "/birthday-party-kids-celebration-themes.jpg",
                features: ["Sala exclusiva privada", "Combos especiales incluidos", "Videojuegos opcionales", "Saludo personalizado", "Decoración temática", "Fotografías del evento"],
                stats: ["Desde 15 personas", "Paquetes personalizables", "Atención dedicada"],
                href: "/servicios/corporate/planet-fiesta"
            },
            {
                id: 9,
                title: "Publicidad",
                description: "Espacios publicitarios con alta visibilidad y alcance nacional",
                longDescription:
                    "Promociona tu marca en nuestros cines. Publicidad en pantallas pre-función (4K), foyers, zonas estratégicas. Alta visibilidad, excelente recordación de marca y alcance a nivel nacional. Segmentación demográfica disponible.",
                icon: "📺",
                image: "/advertising-screen-cinema-projection.jpg",
                features: ["Proyección 4K en pantallas", "Publicidad en foyers", "Alcance nacional", "Alta recordación", "Segmentación demográfica", "Reportes de impacto"],
                stats: ["2M+ espectadores/mes", "50+ salas", "ROI comprobado"],
                href: "/servicios/corporate/marketing"
            },
            {
                id: 10,
                title: "At Work",
                description: "Programa empresarial con entradas y combos a precios especiales",
                longDescription:
                    "Programa de beneficios exclusivo para empresas. Ofrece a tus colaboradores entradas a precios especiales y combos con tarifas preferenciales. Mejora la satisfacción laboral y fortalece la cultura organizacional.",
                icon: "💼",
                image: "/employee-benefits-rewards-program.jpg",
                features: ["Entradas a precios especiales", "Combos con descuento", "Acceso preferencial", "Facturación mensual", "Gestión online", "Reportes de uso"],
                stats: ["50K+ colaboradores", "20-30% descuento", "50+ empresas"],
                href: "/servicios/corporate/at-work"
            },
        ],
    },
    digital: {
        title: "Servicios Digitales",
        description: "Plataformas y canales digitales",
        color: "#3399FF",
        services: [
            {
                id: 11,
                title: "App Cineplanet",
                description: "Compra de entradas, combos y gestión de puntos",
                longDescription:
                    "Aplicación móvil completa para clientes Cineplanet. Compra de entradas para todas las funciones, compra de combos para recoger en dulcería, gestión completa del programa de puntos Planet, cartelera actualizada, y mucho más. Disponible para iOS y Android.",
                icon: "📱",
                image: "/mobile-app-smartphone-cineplanet-interface.jpg",
                features: ["Compra de entradas 24/7", "Compra de combos", "Gestión de Puntos Planet", "Cartelera en tiempo real", "Selección de asientos", "Pagos seguros", "Notificaciones de estrenos"],
                stats: ["iOS y Android", "500K+ descargas", "Calificación 4.5★"],
                href: "/servicios/digital/app-cineplanet"
            },
            {
                id: 12,
                title: "Web Cineplanet",
                description: "Portal principal con servicios corporativos integrados",
                longDescription:
                    "Portal web oficial de Cineplanet. Información completa de cartelera, compra de entradas y combos, acceso a todos los servicios corporativos, blog de cine, y soporte al cliente. Plataforma responsive y segura disponible 24/7.",
                icon: "🌐",
                image: "/web-application-dashboard-technology.jpg",
                features: ["Compra de entradas", "Compra de combos", "Servicios corporativos", "Blog de cine", "Soporte en línea", "Responsive design", "SSL encryption"],
                stats: ["1M+ visitas/mes", "Disponible 24/7", "99.9% uptime"],
                href: "/servicios/digital/web-cineplanet"
            },
        ],
    },
}
