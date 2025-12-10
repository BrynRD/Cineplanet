"use client"

import type { SubService } from "@/lib/services-data"

interface SpecsTableProps {
    services: SubService[]
    color?: string
}

export default function SpecsTable({ services, color = "#00A3E0" }: SpecsTableProps) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse">
                <thead>
                    <tr style={{ backgroundColor: `${color}15` }}>
                        <th className="text-left p-4 font-bold text-gray-900 border-b-2" style={{ borderColor: color }}>
                            Servicio
                        </th>
                        <th className="text-left p-4 font-bold text-gray-900 border-b-2" style={{ borderColor: color }}>
                            SLA
                        </th>
                        <th className="text-left p-4 font-bold text-gray-900 border-b-2" style={{ borderColor: color }}>
                            Prioridad
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {services.map((service, index) => (
                        <tr
                            key={index}
                            className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                        >
                            <td className="p-4">
                                <div className="font-semibold text-gray-900">{service.name}</div>
                                <div className="text-sm text-gray-500 mt-1">{service.description}</div>
                            </td>
                            <td className="p-4">
                                <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
                                    {service.sla || "N/A"}
                                </span>
                            </td>
                            <td className="p-4">
                                <span
                                    className={`inline-block px-3 py-1 rounded-full text-sm font-bold text-white ${service.priority === "Crítica"
                                            ? "bg-red-500"
                                            : service.priority === "Alta"
                                                ? "bg-orange-500"
                                                : service.priority === "Media"
                                                    ? "bg-blue-500"
                                                    : "bg-gray-500"
                                        }`}
                                >
                                    {service.priority || "N/A"}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
