"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Repeat, User, LibraryBig, BookOpenText } from "lucide-react"
import { cn } from "@/lib/utils"

export function BottomNav() {
  const pathname = usePathname()

  // Do not show bottom nav inside a lesson
  if (pathname.includes('/lesson/') || pathname.includes('/flashcards/')) return null;

  const links = [
    { href: '/', icon: Home, label: 'Início' },
    { href: '/review', icon: Repeat, label: 'Revisar' },
    { href: '/vocab', icon: LibraryBig, label: 'Mente' },
    { href: '/stories', icon: BookOpenText, label: 'Ler' },
    { href: '/profile', icon: User, label: 'Perfil' },
  ]

  return (
    <nav className="fixed bottom-6 left-0 right-0 z-50 pointer-events-none">
      <div className="flex justify-around items-center h-16 max-w-[calc(100%-2rem)] sm:max-w-md mx-auto px-4 bg-slate-900 border border-slate-800 rounded-[32px] shadow-2xl pointer-events-auto shadow-black/50">
        {links.map((link) => {
          const isActive = pathname === link.href
          const Icon = link.icon
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors relative",
                isActive ? "text-white" : "text-slate-500 hover:text-slate-300"
              )}
            >
              <div className={cn(
                "w-12 h-10 flex flex-col items-center justify-center rounded-2xl transition-all",
                isActive && "bg-slate-800"
              )}>
                <Icon className={cn("w-5 h-5", isActive ? "text-white" : "text-slate-500")} strokeWidth={isActive ? 2.5 : 2} />
              </div>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
