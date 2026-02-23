'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  FileText,
  CheckSquare,
  TrendingUp,
  Leaf,
  ShoppingCart,
  Settings,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'Projects', href: '/projects', icon: Leaf },
  { label: 'MRV Reports', href: '/reports', icon: FileText },
  { label: 'Verification', href: '/verification', icon: CheckSquare },
  { label: 'Carbon Credits', href: '/credits', icon: TrendingUp },
  { label: 'Marketplace', href: '/marketplace', icon: ShoppingCart },
  { label: 'Settings', href: '/settings', icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()
  const [userProfile, setUserProfile] = useState({
    fullName: 'Admin User',
    role: 'Verifier',
  })

  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile')
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile)
        setUserProfile({
          fullName: parsed.fullName || 'Admin User',
          role: parsed.role || 'Verifier',
        })
      } catch (error) {
        console.error('Failed to load saved profile:', error)
      }
    }
  }, [])

  return (
    <aside className="h-screen w-64 bg-white border-r border-gray-200 flex flex-col">

      {/* Logo Section (Same Height as Navbar) */}
      <div className="h-16 flex items-center justify-center border-b border-gray-200">
        <h1 className="text-xl font-extrabold tracking-wide bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">
          BlueCarbon Nexus
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-all duration-200',
                    isActive
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-700 hover:bg-gray-100'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer Profile */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
            {userProfile.fullName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">
              {userProfile.fullName}
            </p>
            <p className="text-xs text-gray-500">
              {userProfile.role}
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}