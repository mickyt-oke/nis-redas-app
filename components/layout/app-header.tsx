'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Bell, User, Settings, LogOut, Menu, X, Archive, LayoutDashboard, FileText, BarChart2, Users, GitPullRequest } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'

export function AppHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const navigation = [
    { name: 'Dashboard', href: '/dashboard/admin', icon: LayoutDashboard, current: pathname === '/dashboard/admin' },
    { name: 'Documents', href: '/dashboard/admin/documents', icon: FileText, current: pathname.includes('/documents') },
    { name: 'Reports', href: '/dashboard/admin/reports', icon: FileText, current: pathname.includes('/reports') },
    { name: 'Analytics', href: '/dashboard/admin/analytics', icon: BarChart2, current: pathname.includes('/analytics') },
    { name: 'Users', href: '/dashboard/admin/users', icon: Users, current: pathname.includes('/users') },
    { name: 'Workflow', href: '/dashboard/admin/workflow', icon: GitPullRequest, current: pathname.includes('/workflow') },
    { name: 'Archiving', href: '/dashboard/admin/archiving', icon: Archive, current: pathname.includes('/archiving') },
  ]

  const getRoleInfo = () => {
    if (pathname.includes('/admin')) return { role: 'Admin', variant: 'default' as const }
    if (pathname.includes('/approver')) return { role: 'Approver', variant: 'secondary' as const }
    if (pathname.includes('/vetter')) return { role: 'Vetter', variant: 'outline' as const }
    return { role: 'User', variant: 'secondary' as const }
  }

  const { role, variant } = getRoleInfo()

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-3">
              <div className="relative h-10 w-10 flex-shrink-0">
                <Image
                  src="/nis-logo.png"
                  alt="Nigeria Immigration Service Logo"
                  fill
                  className="object-contain"
                  priority
                  sizes="40px"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">NIS REDAS</h1>
                <p className="text-sm text-gray-600 hidden sm:block">Nigeria Immigration Service</p>
              </div>
            </Link>
            <Badge variant={variant} className="hidden sm:inline-flex">{role}</Badge>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-8" role="navigation" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${
                  item.current
                    ? 'bg-green-100 text-green-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
                aria-current={item.current ? 'page' : undefined}
              >
                <item.icon className="mr-2 h-4 w-4 inline-block" />
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Notifications */}
            <Button
              variant="ghost"
              size="sm"
              className="relative focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                3
              </span>
              <span className="sr-only">3 unread notifications</span>
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                  aria-label="User menu"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User avatar" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">John Doe</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      john.doe@immigration.gov.ng
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t py-4" id="mobile-menu">
            <nav className="flex flex-col space-y-2" role="navigation" aria-label="Mobile navigation">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${
                    item.current
                      ? 'bg-green-100 text-green-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-current={item.current ? 'page' : undefined}
                >
                  <item.icon className="mr-2 h-4 w-4 inline-block" />
                  {item.name}
                </Link>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t">
              <Badge variant={variant} className="ml-3">{role}</Badge>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
