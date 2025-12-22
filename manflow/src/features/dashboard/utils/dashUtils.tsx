// dashUtils.ts
import { DailyMetric } from "../types/dashTypes"

export function filterByPeriod(data: DailyMetric[], days: number) {
  return data.slice(-days)
}

export function buildServiceStatus(data: DailyMetric[]) {
  const lastDay = data[data.length - 1]

  return [
    { name: "Pendentes", value: lastDay.pendingServices },
    { name: "Atrasados", value: lastDay.lateServices },
    { name: "Concluídos", value: lastDay.completedServices },
  ]
}

export function buildProjectsEvolution(data: DailyMetric[]) {
  return data.map(d => ({
    date: d.date,
    total:
      d.pendingServices +
      d.lateServices +
      d.completedServices,
  }))
}
