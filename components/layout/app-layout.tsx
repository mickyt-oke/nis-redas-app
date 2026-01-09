'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Archive, HomeIcon, UsersIcon, FileTextIcon, BriefcaseIcon, BarChartIcon, SettingsIcon, LogOutIcon, UserIcon, BellIcon, MailIcon, CalendarIcon, ClipboardListIcon, ShieldCheckIcon, WorkflowIcon, LayoutDashboardIcon, UserCogIcon, FileArchiveIcon } from 'lucide-react'
import { AppHeader } from '@/components/layout/app-header'
import { AppFooter } from '@/components/layout/app-footer'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

// Define the navigation items array
const navigationItems = [
  // User Dashboard
  {
    title: 'User Dashboard',
    href: '/dashboard/user',
    icon: LayoutDashboardIcon,
    description: 'Overview of user activities',
    roles: ['command', 'zone', 'headquarters'],
  },
  {
    title: 'My Reports',
    href: '/dashboard/user/reports',
    icon: FileTextIcon,
    description: 'View and manage your submitted reports',
    roles: ['command', 'zone', 'headquarters'],
  },
  {
    title: 'New Report',
    href: '/dashboard/user/reports/new',
    icon: FileTextIcon,
    description: 'Create a new report',
    roles: ['command', 'zone', 'headquarters'],
  },
  {
    title: 'Document Upload',
    href: '/dashboard/user/upload',
    icon: Archive,
    description: 'Upload new documents',
    roles: ['command', 'zone', 'headquarters'],
  },
  {
    title: 'My Documents',
    href: '/dashboard/user/documents',
    icon: FileArchiveIcon,
    description: 'View and manage your uploaded documents',
    roles: ['command', 'zone', 'headquarters'],
  },
  // Admin Dashboard
  {
    title: 'Admin Dashboard',
    href: '/dashboard/admin',
    icon: LayoutDashboardIcon,
    description: 'Manage admin settings',
    roles: ['vetting admin', 'supervisor', 'super-admin'],
  },
  {
    title: 'User Management',
    href: '/dashboard/admin/users',
    icon: UsersIcon,
    description: 'Manage user accounts',
    roles: ['super-admin'],
  },
  {
    title: 'Staff Management',
    href: '/dashboard/admin/staff',
    icon: BriefcaseIcon,
    description: 'Manage staff records, leave, and performance',
    roles: ['vetting admin', 'supervisor', 'super-admin'],
  },
  {
    title: 'Workflow Management',
    href: '/dashboard/admin/workflow',
    icon: WorkflowIcon,
    description: 'Manage approval workflows',
    roles: ['supervisor', 'super-admin'],
  },
  {
    title: 'Archiving',
    href: '/dashboard/admin/archiving',
    icon: FileArchiveIcon,
    description: 'Document archiving and search',
    roles: ['vetting admin', 'supervisor', 'super-admin'],
  },
  {
    title: 'Reports',
    href: '/dashboard/admin/reports/new',
    icon: FileTextIcon,
    description: 'Generate and view reports',
    roles: ['vetting admin', 'supervisor', 'super-admin'],
  },
  {
    title: 'Analytics',
    href: '/dashboard/admin/analytics',
    icon: BarChartIcon,
    description: 'View system analytics and charts',
    roles: ['super-admin'],
  },
  {
    title: 'Settings',
    href: '/dashboard/admin/settings',
    icon: SettingsIcon,
    description: 'Configure system settings',
    roles: ['super-admin'],
  },
]

// Placeholder for user roles (replace with actual authentication logic)
const currentUserRoles = ['super-admin', 'command'] // Example: User has super-admin and command roles

interface AppLayoutProps {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname()

  // Filter navigation items based on user roles
  const filteredNavigationItems = navigationItems.filter(item =>
    item.roles.some(role => currentUserRoles.includes(role))
  )

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader />
      <main className="flex-1">
        <SidebarProvider defaultOpen={true}>
          <Sidebar collapsible="icon" variant="sidebar">
            <SidebarHeader className="relative flex h-16 items-center justify-center">
              <Link href="/dashboard/user" className="flex items-center gap-2 font-semibold">
                <img src="/nis-logo.png" alt="NIS Logo" className="h-8 w-8" />
                <span className="text-lg group-data-[state=collapsed]:hidden">NIS REDAS</span>
              </Link>
              <SidebarTrigger className="absolute right-2 top-1/2 -translate-y-1/2 group-data-[state=collapsed]:hidden" />
            </SidebarHeader>
            <SidebarContent className="flex-1">
              <ScrollArea className="h-full">
                <SidebarGroup>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {filteredNavigationItems.map(item => (
                        <SidebarMenuItem key={item.href}>
                          <SidebarMenuButton asChild isActive={pathname === item.href}>
                            <Link href={item.href}>
                              <item.icon />
                              <span>{item.title}</span>
                            </Link>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              </ScrollArea>
            </SidebarContent>
            <SidebarFooter className="flex flex-col gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton className="w-full">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src="/placeholder-user.jpg" alt="User Avatar" />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <span className="group-data-[state=collapsed]:hidden">Current User</span>
                    <LogOutIcon className="ml-auto h-4 w-4 group-data-[state=collapsed]:hidden" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent side="right" align="end" className="w-[--radix-popper-anchor-width]">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <UserIcon className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <SettingsIcon className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <LogOutIcon className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarFooter>
            <SidebarRail />
          </Sidebar>
          <SidebarInset className="flex-1 overflow-auto p-4 md:p-6">
            {children}
          </SidebarInset>
        </SidebarProvider>
      </main>
      <AppFooter />
    </div>
  )
}
