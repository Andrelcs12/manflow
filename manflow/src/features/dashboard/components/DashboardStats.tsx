"use client"

import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

import { DailyMetric } from "../types/dashTypes"

/* =======================
   DOMAIN FUNCTIONS
======================= */

// status do último dia do período
function buildServiceStatus(
  data: DailyMetric[]
) {
  const lastDay = data[data.length - 1]

  return [
    {
      name: "Pendentes",
      value: lastDay.pendingServices,
    },
    {
      name: "Atrasados",
      value: lastDay.lateServices,
    },
    {
      name: "Concluídos",
      value: lastDay.completedServices,
    },
  ]
}

// evolução total de serviços
function buildProjectsEvolution(
  data: DailyMetric[]
) {
  return data.map(d => ({
    date: d.date,
    total:
      d.pendingServices +
      d.lateServices +
      d.completedServices,
  }))
}

/* =======================
   COMPONENT
======================= */

const COLORS = [
  "#2563eb",
  "#dc2626",
  "#16a34a",
]

type Props = {
  data: DailyMetric[]
}

const DashboardStats = ({ data }: Props) => {
  const serviceStatus =
    buildServiceStatus(data)

  const projectsEvolution =
    buildProjectsEvolution(data)

  return (
    <div className="mt-6 grid grid-cols-2 gap-6">
      {/* PIE */}
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <h2 className="mb-2 font-semibold">
          Status dos Serviços
        </h2>

        <ResponsiveContainer
          width="100%"
          height={260}
        >
          <PieChart>
            <Pie
              data={serviceStatus}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={95}
            >
              {serviceStatus.map(
                (_, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />
                )
              )}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* LINE */}
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <h2 className="mb-2 font-semibold">
          Evolução de Projetos
        </h2>

        <ResponsiveContainer
          width="100%"
          height={260}
        >
          <LineChart
            data={projectsEvolution}
          >
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="total"
              stroke="#1e40af"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default DashboardStats
