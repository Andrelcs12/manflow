"use client"

import { Box, Cat, Home, Settings, Users } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const Sidebar = () => {
  const pathname = usePathname()

  const items = [
    {
      name: "Home",
      link: "/dashboard",
      icon: <Home size={20} />,
    },
    {
      name: "Clientes",
      link: "/dashboard/clients",
      icon: <Users size={20} />,
    },
    {
      name: "Serviços",
      link: "/dashboard/services",
      icon: <Box size={20} />,
    },
    {
      name: "Configurações",
      link: "/dashboard/settings",
      icon: <Settings size={20} />,
    },
  ]

  return (
    <aside className="fixed flex h-full w-64 flex-col border-r border-blue-800">

      <div className="flex items-center justify-center gap-2 p-4 text-2xl font-extrabold text-blue-900">
        <Cat strokeWidth={2.5} size={32} />
        <h2>MANFLOW</h2>
      </div>

      <ul className="flex-1 px-2 space-y-1">
        {items.map((item) => {
          const isActive = pathname === item.link

          return (
            <li key={item.link}>
              <Link
                href={item.link}
                className={`flex items-center gap-3 rounded-md px-4 py-2 font-semibold transition
                  ${
                    isActive
                      ? "bg-blue-200 text-blue-900"
                      : "text-gray-700 hover:bg-gray-100"
                  }
                `}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            </li>
          )
        })}
      </ul>

      <div className="border-t border-blue-800 p-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-blue-900" />

          <div className="text-sm">
            <p className="font-semibold">André Lucas</p>
            <p className="text-gray-500">andrelucas@gmail.com</p>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
