import { TrendingDown } from "lucide-react"
import React from "react"

type CardProps = {
  name: string
  value: number
  text: string
  icon: React.ReactNode
  progress: number
  description: string
}

const Card = ({ name, value, icon, progress, text, description }: CardProps) => {
  const isNegative = progress < 0

  return (
    <div className="w-full max-w-sm rounded-xl border border-blue-100 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3 text-blue-900">
        <div className="rounded-lg bg-blue-100 p-2 ">
          {icon}
        </div>
        <h1 className="text-xl font-semibold">{name}</h1>
      </div>

      <div className="mt-4 flex items-end gap-2">
        <span className="text-3xl font-bold text-blue-900">
          {value}
        </span>
        <span className="text-sm font-semibold text-gray-500">
          {text}
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-md font-medium text-gray-600">
          Últimos 30 dias
        </span>

        <span
          className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold
            ${
              isNegative
                ? "bg-red-100 text-red-700"
                : "bg-green-100 text-green-700"
            }
          `}
        >
          <TrendingDown size={16} />
          {Math.abs(progress)}%
        </span>
      </div>
    </div>
  )
}

export default Card
