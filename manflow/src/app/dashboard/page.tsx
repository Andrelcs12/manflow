"use client"

import { useState } from "react"
import DashboardStats from "../../features/dashboard/components/DashboardStats"
import { dashboardMock, DailyMetric } from "../../features/dashboard/types/dashTypes"

/* =======================
   PERIOD LOGIC
======================= */

const periodMap = {
  Hoje: 1,
  "7 dias": 7,
  "30 dias": 30,
} as const

type PeriodKey = keyof typeof periodMap

function filterByPeriod(
  data: DailyMetric[],
  days: number
) {
  return data.slice(-days)
}

/* =======================
   COMPONENT
======================= */

const Dashboard = () => {
  const [period, setPeriod] =
    useState<PeriodKey>("7 dias")

  const filteredData = filterByPeriod(
    dashboardMock,
    periodMap[period]
  )

  return (
    <div>
      <h1 className="text-2xl font-semibold">
        Dashboard
      </h1>

      <div className="mt-4 flex gap-2">
        {Object.keys(periodMap).map(p => (
          <button
            key={p}
            onClick={() =>
              setPeriod(p as PeriodKey)
            }
            className={`rounded-lg px-4 py-2 font-semibold
              ${
                period === p
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }
            `}
          >
            {p}
          </button>
        ))}
      </div>

      <DashboardStats data={filteredData} />
    </div>
  )
}

export default Dashboard
