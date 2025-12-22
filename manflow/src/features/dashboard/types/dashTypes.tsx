// dashboard-mock.ts
export type DailyMetric = {
  date: string // ISO: yyyy-mm-dd
  activeUsers: number
  clients: number
  pendingServices: number
  lateServices: number
  completedServices: number
}

export const dashboardMock: DailyMetric[] = [
  { date: "2025-11-21", activeUsers: 18, clients: 7, pendingServices: 1, lateServices: 2, completedServices: 4},
  { date: "2025-11-22", activeUsers: 19, clients: 7, pendingServices: 15, lateServices: 4, completedServices: 7 },
  { date: "2025-11-23", activeUsers: 20, clients: 8, pendingServices: 15, lateServices: 3, completedServices: 8 },
  { date: "2025-11-24", activeUsers: 21, clients: 8, pendingServices: 14, lateServices: 3, completedServices: 9 },
  { date: "2025-11-25", activeUsers: 22, clients: 9, pendingServices: 14, lateServices: 3, completedServices: 10 },
  { date: "2025-11-26", activeUsers: 23, clients: 9, pendingServices: 13, lateServices: 3, completedServices: 11 },
  { date: "2025-11-27", activeUsers: 24, clients: 10, pendingServices: 13, lateServices: 3, completedServices: 12 },
  { date: "2025-11-28", activeUsers: 25, clients: 10, pendingServices: 12, lateServices: 2, completedServices: 13 },
  { date: "2025-11-29", activeUsers: 26, clients: 11, pendingServices: 12, lateServices: 2, completedServices: 14 },
  { date: "2025-11-30", activeUsers: 27, clients: 11, pendingServices: 11, lateServices: 2, completedServices: 15 },

  { date: "2025-12-01", activeUsers: 28, clients: 5, pendingServices:8, lateServices: 5, completedServices: 12 },
  { date: "2025-12-02", activeUsers: 29, clients: 12, pendingServices: 10, lateServices: 2, completedServices: 17 },
  { date: "2025-12-03", activeUsers: 30, clients: 13, pendingServices: 10, lateServices: 2, completedServices: 18 },
  { date: "2025-12-04", activeUsers: 31, clients: 13, pendingServices: 9, lateServices: 2, completedServices: 19 },
  { date: "2025-12-05", activeUsers: 32, clients: 14, pendingServices: 9, lateServices: 1, completedServices: 20 },
  { date: "2025-12-06", activeUsers: 33, clients: 14, pendingServices: 9, lateServices: 1, completedServices: 21 },
  { date: "2025-12-07", activeUsers: 34, clients: 15, pendingServices: 8, lateServices: 1, completedServices: 22 },
  { date: "2025-12-08", activeUsers: 35, clients: 15, pendingServices: 8, lateServices: 1, completedServices: 23 },
  { date: "2025-12-09", activeUsers: 36, clients: 16, pendingServices: 8, lateServices: 1, completedServices: 24 },
  { date: "2025-12-10", activeUsers: 37, clients: 16, pendingServices: 7, lateServices: 1, completedServices: 25 },

  { date: "2025-12-11", activeUsers: 38, clients: 17, pendingServices: 7, lateServices: 1, completedServices: 26 },
  { date: "2025-12-12", activeUsers: 39, clients: 17, pendingServices: 7, lateServices: 1, completedServices: 27 },
  { date: "2025-12-13", activeUsers: 40, clients: 18, pendingServices: 6, lateServices: 1, completedServices: 28 },
  { date: "2025-12-14", activeUsers: 41, clients: 18, pendingServices: 6, lateServices: 1, completedServices: 29 },
  { date: "2025-12-15", activeUsers: 42, clients: 19, pendingServices: 6, lateServices: 1, completedServices: 30 },
  { date: "2025-12-16", activeUsers: 43, clients: 19, pendingServices: 5, lateServices: 1, completedServices: 31 },
  { date: "2025-12-17", activeUsers: 44, clients: 20, pendingServices: 5, lateServices: 1, completedServices: 32 },
  { date: "2025-12-18", activeUsers: 45, clients: 20, pendingServices: 5, lateServices: 1, completedServices: 33 },
  { date: "2025-12-19", activeUsers: 46, clients: 21, pendingServices: 4, lateServices: 1, completedServices: 34 },
  { date: "2025-12-20", activeUsers: 47, clients: 21, pendingServices: 4, lateServices: 1, completedServices: 35 },
]
