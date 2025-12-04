"use client"

import ServiceCard from "./service-card"

interface Service {
  id: number
  title: string
  description: string
  icon: string
}

interface ServiceCategoryProps {
  title: string
  description: string
  services: Service[]
  colorClass: string
}

export default function ServiceCategory({ title, description, services, colorClass }: ServiceCategoryProps) {
  return (
    <section className="mb-24">
      {/* Category Header */}
      <div className="mb-16">
        <div className={`inline-block bg-gradient-to-r ${colorClass} px-4 py-2 rounded-full mb-4`}>
          <h2 className="text-white text-2xl font-bold">{title}</h2>
        </div>
        <p className="text-muted-foreground text-lg max-w-2xl mt-4">{description}</p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} categoryColor={colorClass} />
        ))}
      </div>
    </section>
  )
}
