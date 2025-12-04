"use client"

export default function Footer() {
  return (
    <footer className="border-t border-blue-100 bg-white py-16 mt-32">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold mb-3" style={{ color: "#001D52" }}>
              Cineplanet
            </h3>
            <p className="text-sm text-gray-600">
              Transformando la experiencia cinematográfica con tecnología y servicio de clase mundial.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: "#001D52" }}>
              Enlaces
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <a href="#" className="hover:text-blue-700 transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-700 transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-700 transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: "#001D52" }}>
              Contacto
            </h4>
            <p className="text-sm text-gray-600">
              Email: info@cineplanet.com
              <br />
              Tel: +1 (555) 123-4567
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-blue-100 pt-8 text-center text-sm text-gray-600">
          <p>&copy; 2025 Cineplanet. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
