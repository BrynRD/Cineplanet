export interface SubService {
    name: string
    description: string
    sla?: string
    priority?: string
    features?: string[]
}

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
    subServices?: SubService[]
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
    it: ServiceCategory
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
    it: {
        title: "Gestión de TI",
        description: "Infraestructura tecnológica y soporte especializado",
        color: "#00A3E0",
        services: [
            {
                id: 13,
                title: "Gestión de Usuarios",
                description: "Administración completa de cuentas y permisos corporativos",
                longDescription:
                    "Gestión integral de usuarios en todos los sistemas internos de Cineplanet. Desde la creación de cuentas hasta la auditoría de accesos, garantizamos la seguridad y eficiencia en la administración de permisos.",
                icon: "🔧",
                image: "/it-user-management.jpg",
                features: ["Creación y eliminación de cuentas", "Gestión de permisos", "Restablecimiento de contraseñas", "Auditoría de accesos", "Soporte 24/7"],
                stats: ["7 servicios", "SLA 24-48h", "Disponible 24/7"],
                href: "/servicios/it/gestion-usuarios",
                subServices: [
                    {
                        name: "Creación de Cuenta de Colaborador",
                        description: "Registro de un nuevo usuario en los sistemas internos (Intranet, correo corporativo, POS, Proyectores, etc.). Incluye asignación de permisos básicos según cargo y sede.",
                        sla: "24 horas",
                        priority: "Media"
                    },
                    {
                        name: "Eliminación de Cuenta de Colaborador",
                        description: "Desactivación o eliminación de usuario por término laboral o cambio de área. Garantiza la revocación completa de accesos a todos los sistemas corporativos.",
                        sla: "48 horas",
                        priority: "Alta"
                    },
                    {
                        name: "Modificación de Perfil de Acceso",
                        description: "Cambio o actualización de roles, permisos o privilegios en sistemas críticos como POS, confitería, socio Cineplanet o cartelera.",
                        sla: "24 horas",
                        priority: "Media"
                    },
                    {
                        name: "Restablecimiento de Contraseña",
                        description: "Servicio para recuperar acceso por olvido de clave o expiración. Se aplica a correo institucional, intranet, POS u otros sistemas.",
                        sla: "4 horas",
                        priority: "Alta"
                    },
                    {
                        name: "Desbloqueo de Cuenta",
                        description: "Rehabilitación de cuentas bloqueadas por múltiples intentos fallidos o bloqueo de seguridad.",
                        sla: "2 horas",
                        priority: "Alta"
                    },
                    {
                        name: "Asignación de Permisos Especiales",
                        description: "Otorgamiento de accesos avanzados para jefaturas y encargados de sede según necesidad operativa (ej. edición de precios, habilitación de promociones).",
                        sla: "24 horas",
                        priority: "Media"
                    },
                    {
                        name: "Revisión de Auditoría de Accesos",
                        description: "Evaluación de accesos sospechosos o no autorizados. Se realiza ante alertas o incidentes internos.",
                        sla: "12 horas",
                        priority: "Crítica"
                    }
                ]
            },
            {
                id: 14,
                title: "Soporte Técnico",
                description: "Atención y resolución de incidentes tecnológicos",
                longDescription:
                    "Equipo especializado en soporte técnico para todos los equipos y sistemas de Cineplanet. Desde instalación de software hasta reparación de hardware, garantizamos la continuidad operativa.",
                icon: "💻",
                image: "/it-technical-support.jpg",
                features: ["Atención de incidentes", "Soporte remoto", "Mantenimiento preventivo", "Instalación de software", "Respuesta rápida"],
                stats: ["8 servicios", "SLA < 4h", "Soporte 24/7"],
                href: "/servicios/it/soporte-tecnico",
                subServices: [
                    {
                        name: "Atención de Incidentes TI",
                        description: "Registro, análisis y solución de problemas técnicos (hardware, software, red, sistemas de cine, POS, etc.). Incluye seguimiento y cierre del ticket.",
                        sla: "4 horas",
                        priority: "Alta"
                    },
                    {
                        name: "Instalación de Software Autorizado",
                        description: "Instalación de programas aprobados por TI para áreas operativas y administrativas.",
                        sla: "24 horas",
                        priority: "Media"
                    },
                    {
                        name: "Actualización de Equipos de Oficina",
                        description: "Mejora o actualización de hardware (RAM, SSD, periféricos) y software de los equipos de trabajo.",
                        sla: "48 horas",
                        priority: "Media"
                    },
                    {
                        name: "Mantenimiento Preventivo de Equipos",
                        description: "Limpieza física, revisión del rendimiento, actualizaciones y verificación general del funcionamiento de laptops y PCs corporativas.",
                        sla: "Programado",
                        priority: "Baja"
                    },
                    {
                        name: "Reemplazo de Periféricos",
                        description: "Cambio de mouse, teclado, lector de QR, impresoras de POS, entre otros dispositivos defectuosos.",
                        sla: "24 horas",
                        priority: "Media"
                    },
                    {
                        name: "Soporte Remoto",
                        description: "Atención de problemas técnicos vía acceso remoto cuando no se requiere visita presencial.",
                        sla: "2 horas",
                        priority: "Alta"
                    },
                    {
                        name: "Configuración de Correo Corporativo",
                        description: "Alta inicial y sincronización en PC, smartphone o tablet del colaborador.",
                        sla: "4 horas",
                        priority: "Media"
                    },
                    {
                        name: "Reparación de Equipos de Cómputo",
                        description: "Atención de fallas físicas, pantalla, batería, rendimiento o problemas eléctricos.",
                        sla: "72 horas",
                        priority: "Media"
                    }
                ]
            },
            {
                id: 15,
                title: "Operaciones de Cine",
                description: "Soporte especializado para sistemas de proyección y ventas",
                longDescription:
                    "Servicios técnicos especializados para la operación diaria de los cines. Desde la gestión de cartelera hasta el mantenimiento de proyectores digitales y sistemas POS.",
                icon: "🎬",
                image: "/it-cinema-operations.jpg",
                features: ["Gestión de cartelera", "Soporte proyectores", "Sistemas POS", "Validación QR", "Sincronización TMS"],
                stats: ["15 servicios", "Crítico 24/7", "Tiempo real"],
                href: "/servicios/it/operaciones-cine",
                subServices: [
                    {
                        name: "Actualización de Cartelera",
                        description: "Modificación de horarios, películas, formatos y promociones disponibles para el público. Incluye publicaciones urgentes o ajustes por demanda.",
                        sla: "1 hora",
                        priority: "Crítica"
                    },
                    {
                        name: "Gestión de Programación de Salas",
                        description: "Configuración de funciones, tiempos de limpieza, sincronización con sistemas centrales y coordinación con distribuidores.",
                        sla: "4 horas",
                        priority: "Alta"
                    },
                    {
                        name: "Validación de Entradas QR",
                        description: "Atención de fallas en el escáner, problemas de lectura, desincronización o duplicidad de códigos.",
                        sla: "30 minutos",
                        priority: "Crítica"
                    },
                    {
                        name: "Conexión y Soporte de Proyectores Digitales",
                        description: "Diagnóstico y corrección de fallas de conexión, resolución, lámpara, servidor TMS o equipos de reproducción de contenido.",
                        sla: "1 hora",
                        priority: "Crítica"
                    },
                    {
                        name: "Mantenimiento de Servidores de Contenido (TMS / LMS)",
                        description: "Actualización, verificación y sincronización de servidores encargados de almacenar y distribuir contenido audiovisual a las salas.",
                        sla: "2 horas",
                        priority: "Crítica"
                    },
                    {
                        name: "Falla en Sistemas de Sonido de Sala",
                        description: "Atención a problemas de audio (canales, parlantes, volumen, distorsión) durante las proyecciones.",
                        sla: "30 minutos",
                        priority: "Crítica"
                    },
                    {
                        name: "Problemas de Pantalla Gigante",
                        description: "Revisión de cortes de proyección, sombras, manchas, problemas de foco o apagados repentinos.",
                        sla: "1 hora",
                        priority: "Crítica"
                    },
                    {
                        name: "Actualización del Sistema de Combos/Confitería",
                        description: "Configuración de nuevos productos, precios, promociones y combos especiales a nivel nacional o por sede.",
                        sla: "4 horas",
                        priority: "Media"
                    },
                    {
                        name: "Validación de Cupones y Refill",
                        description: "Corrección de fallas al aplicar descuentos, cupones digitales o refills en el sistema de confitería.",
                        sla: "2 horas",
                        priority: "Alta"
                    },
                    {
                        name: "Soporte al POS de Confitería",
                        description: "Atención de fallas en ventas, pantallas, lectores de código, impresoras o cobros rechazados.",
                        sla: "30 minutos",
                        priority: "Crítica"
                    },
                    {
                        name: "Soporte al POS de Boletería",
                        description: "Resolución de errores al emitir boletos, problemas de impresión o caídas de sistema.",
                        sla: "30 minutos",
                        priority: "Crítica"
                    },
                    {
                        name: "Gestión de Promociones Socio Cineplanet",
                        description: "Activación, actualización o eliminación de beneficios para miembros del programa de fidelización.",
                        sla: "4 horas",
                        priority: "Media"
                    },
                    {
                        name: "Acreditación Manual de Puntos",
                        description: "Asignación especial cuando la acreditación automática de puntos falla por QR ilegible, error del sistema o reclamo del cliente.",
                        sla: "2 horas",
                        priority: "Alta"
                    },
                    {
                        name: "Anulación o Reverso de Compra",
                        description: "Corrección de operaciones erróneas o duplicadas en boletería o confitería.",
                        sla: "1 hora",
                        priority: "Alta"
                    },
                    {
                        name: "Sincronización con Sistemas Externos",
                        description: "Atención a fallas de integración con proveedores de contenido, plataformas de pago o sistemas corporativos.",
                        sla: "2 horas",
                        priority: "Crítica"
                    }
                ]
            },
            {
                id: 16,
                title: "Web e Intranet",
                description: "Gestión de portales internos y contenido digital",
                longDescription:
                    "Administración y mantenimiento de la intranet corporativa y portales web. Actualización de contenido, gestión de permisos y desarrollo de nuevos módulos.",
                icon: "🌐",
                image: "/it-web-intranet.jpg",
                features: ["Actualización de contenido", "Gestión de permisos", "Desarrollo de módulos", "Respaldo de datos", "Soporte continuo"],
                stats: ["6 servicios", "SLA 24h", "99.9% uptime"],
                href: "/servicios/it/web-intranet",
                subServices: [
                    {
                        name: "Actualización de Contenido del Portal Interno",
                        description: "Publicación de noticias, avisos operativos, manuales, políticas internas o novedades para las sedes.",
                        sla: "24 horas",
                        priority: "Media"
                    },
                    {
                        name: "Gestión de Permisos para Editores",
                        description: "Asignación de autorización a determinados usuarios para modificar contenido de la intranet.",
                        sla: "12 horas",
                        priority: "Media"
                    },
                    {
                        name: "Corrección de Errores en la Web Interna",
                        description: "Solución de fallas visuales, problemas de carga, enlaces rotos o errores en módulos internos.",
                        sla: "8 horas",
                        priority: "Alta"
                    },
                    {
                        name: "Solicitud de Nuevos Módulos Internos",
                        description: "Desarrollo de herramientas a medida, como reportes automáticos o nuevos flujos para áreas operativas.",
                        sla: "Según proyecto",
                        priority: "Media"
                    },
                    {
                        name: "Respaldo y Recuperación de Información",
                        description: "Restauración de archivos borrados, copias de seguridad o recuperación ante fallos.",
                        sla: "4 horas",
                        priority: "Crítica"
                    },
                    {
                        name: "Actualización de Políticas Internas",
                        description: "Carga y gestión de documentos oficiales (TIC, seguridad, procedimientos).",
                        sla: "24 horas",
                        priority: "Baja"
                    }
                ]
            },
            {
                id: 17,
                title: "Seguridad Informática",
                description: "Protección de sistemas y datos corporativos",
                longDescription:
                    "Servicios especializados en ciberseguridad. Desde la detección de phishing hasta la implementación de doble autenticación, protegemos la información de Cineplanet.",
                icon: "🔐",
                image: "/it-security.jpg",
                features: ["Detección de amenazas", "Análisis de seguridad", "Bloqueo de dispositivos", "Auditoría de logs", "2FA"],
                stats: ["5 servicios", "Monitoreo 24/7", "ISO 27001"],
                href: "/servicios/it/seguridad",
                subServices: [
                    {
                        name: "Reporte de Intento de Phishing",
                        description: "Reporte inmediato de correos sospechosos o mensajes fraudulentos recibidos por colaboradores.",
                        sla: "Inmediato",
                        priority: "Crítica"
                    },
                    {
                        name: "Solicitud de Análisis de Seguridad",
                        description: "Escaneos de vulnerabilidades en sistemas críticos de cine, ventas y operaciones.",
                        sla: "48 horas",
                        priority: "Alta"
                    },
                    {
                        name: "Bloqueo de Dispositivo Perdido",
                        description: "Desactivación remota de laptops o equipos desaparecidos para evitar fugas de información.",
                        sla: "1 hora",
                        priority: "Crítica"
                    },
                    {
                        name: "Revisión de Logs Críticos",
                        description: "Auditoría detallada de accesos, modificaciones o eventos anómalos en sistemas centrales.",
                        sla: "24 horas",
                        priority: "Alta"
                    },
                    {
                        name: "Activación de Doble Autenticación",
                        description: "Configuración del 2FA en cuentas corporativas de roles medios y altos.",
                        sla: "4 horas",
                        priority: "Media"
                    }
                ]
            },
            {
                id: 18,
                title: "Redes y Comunicaciones",
                description: "Infraestructura de red y conectividad",
                longDescription:
                    "Gestión de la infraestructura de red de Cineplanet. Configuración de routers, asignación de IPs, acceso VPN y resolución de problemas de conectividad.",
                icon: "📡",
                image: "/it-networks.jpg",
                features: ["Configuración de red", "Soporte WiFi", "Acceso VPN", "Resolución de fallas", "Monitoreo continuo"],
                stats: ["5 servicios", "SLA 2-4h", "99.5% disponibilidad"],
                href: "/servicios/it/redes",
                subServices: [
                    {
                        name: "Solicitud de Conexión a Red WiFi",
                        description: "Alta de dispositivos autorizados con permisos de red corporativa.",
                        sla: "4 horas",
                        priority: "Media"
                    },
                    {
                        name: "Reporte de Falla de Red",
                        description: "Atención a cortes de Internet, caídas de red interna o latencia elevada.",
                        sla: "2 horas",
                        priority: "Crítica"
                    },
                    {
                        name: "Configuración de Router o Switch de Sede",
                        description: "Ajustes, reinicios, actualizaciones o inspecciones en la infraestructura de red.",
                        sla: "4 horas",
                        priority: "Alta"
                    },
                    {
                        name: "Asignación de IP Fija",
                        description: "Aplicación de direcciones fijas para proyectores, servidores, controladores POS o equipos específicos.",
                        sla: "24 horas",
                        priority: "Media"
                    },
                    {
                        name: "Solicitud de Acceso VPN",
                        description: "Permiso de acceso remoto para jefaturas o áreas críticas.",
                        sla: "12 horas",
                        priority: "Media"
                    }
                ]
            },
            {
                id: 19,
                title: "Servicios Especiales",
                description: "Reportes, capacitación y desarrollo de aplicaciones",
                longDescription:
                    "Servicios adicionales de TI incluyendo generación de reportes personalizados, capacitación técnica, gestión de inventario y desarrollo de aplicaciones internas.",
                icon: "📑",
                image: "/it-special-services.jpg",
                features: ["Reportes personalizados", "Capacitación TI", "Gestión de inventario", "Desarrollo de apps", "Consultoría"],
                stats: ["4 servicios", "Según proyecto", "Soporte dedicado"],
                href: "/servicios/it/servicios-especiales",
                subServices: [
                    {
                        name: "Generación de Reportes TI",
                        description: "Reportes automáticos o personalizados sobre incidentes, disponibilidad, KPIs o consumo de recursos.",
                        sla: "48 horas",
                        priority: "Media"
                    },
                    {
                        name: "Alta de Nuevo Equipo en Inventario",
                        description: "Registro oficial en el inventario TI con número de serie, ubicación y responsable.",
                        sla: "24 horas",
                        priority: "Baja"
                    },
                    {
                        name: "Solicitud de Capacitación TI",
                        description: "Entrenamientos internos para colaboradores en sistemas POS, intranet, proyectores o seguridad.",
                        sla: "Programado",
                        priority: "Media"
                    },
                    {
                        name: "Desarrollo o Mejora de Aplicaciones Internas",
                        description: "Mejoras funcionales o nuevas herramientas para cine, confitería o el programa Socio Cineplanet.",
                        sla: "Según proyecto",
                        priority: "Media"
                    }
                ]
            }
        ],
    }
}
