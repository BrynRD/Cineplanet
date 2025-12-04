# Catálogo de Servicios Cineplanet

Catálogo web interactivo que presenta todos los servicios de Cineplanet: Core, Corporativos y Digitales.

## 🚀 Características

- **Diseño Minimalista**: Inspirado en el estilo clean de Apple/macOS
- **Animaciones Suaves**: Transiciones fluidas con Framer Motion
- **Responsive**: Adaptado a móviles, tablets y desktop
- **Navegación Intuitiva**: Links directos desde navbar a secciones
- **Páginas de Detalle**: Información completa de cada servicio

## 🛠️ Tecnologías

- **Next.js 16** - Framework React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utility-first
- **Framer Motion** - Animaciones
- **Lucide React** - Iconos

## 📦 Instalación

```bash
# Instalar dependencias
pnpm install

# Ejecutar en desarrollo
pnpm dev

# Build para producción
pnpm build

# Previsualizar build
pnpm start
```

## 📁 Estructura

```
app/
  ├── servicios/
  │   ├── core/           # Servicios principales
  │   ├── corporate/      # Servicios corporativos
  │   └── digital/        # Servicios digitales
  ├── layout.tsx
  └── page.tsx           # Página principal (catálogo)

components/
  ├── header.tsx         # Navbar sticky
  ├── footer.tsx
  ├── scroll-reveal.tsx  # Animaciones al scroll
  └── ...

lib/
  └── services-data.ts   # Datos de todos los servicios
```

## 🎨 Servicios Incluidos

### Core
- Venta de Entradas
- Dulcería
- Delivery
- Socio+ (Programa de fidelización)

### Corporativos
- Eventos Corporativos
- Funciones Especiales
- Entradas y Combos
- Publicidad y Marketing

### Digitales
- App Cineplanet

## 🌐 Despliegue en Vercel

1. Conecta tu repositorio en [vercel.com](https://vercel.com)
2. Vercel detectará automáticamente Next.js
3. Click en "Deploy"
4. ¡Listo!

## 📝 Notas

- El proyecto usa Server Components y Client Components de Next.js 16
- Las animaciones están optimizadas para no afectar el rendimiento
- Todas las rutas son generadas estáticamente (SSG)

## 👤 Autor

Cineplanet - Catálogo de Servicios

---

Hecho con ❤️ usando Next.js
