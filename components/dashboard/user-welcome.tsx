"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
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
import { Shield, FileText, Archive, BarChart3, Upload, Search, Users, Settings, LogOut, ArrowRight, Clock, CheckCircle, Bell } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { TokenModal } from '@/components/auth/token-modal'
import { getStoredAuthToken, clearAuthToken } from '@/lib/auth-service'

export function UserWelcome() {
  const router = useRouter()
  const [showTokenModal, setShowTokenModal] = useState(false)
  const [selectedModule, setSelectedModule] = useState<'reporting' | 'archiving' | null>(null)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const handleModuleSelect = (module: 'reporting' | 'archiving') => {
    // Check if user already has a valid token for this module
    const storedToken = getStoredAuthToken()
    
    if (storedToken && (storedToken.module === module || storedToken.module === 'both')) {
      // Token exists and is valid for this module, redirect directly
      redirectToModule(module, storedToken.permissions)
    } else {
      // Show token modal for authentication
      setSelectedModule(module)
      setShowTokenModal(true)
    }
  }

  const handleTokenSuccess = (permissions: string[]) => {
    if (selectedModule) {
      redirectToModule(selectedModule, permissions)
    }
  }

  const redirectToModule = (module: 'reporting' | 'archiving', permissions: string[]) => {
    if (module === 'reporting') {
      router.push('/dashboard/user/reports')
    } else {
      router.push('/dashboard/user/documents')
    }
  }

  const handleLogout = () => {
    clearAuthToken()
    router.push('/')
  }

  const modules = [
    {
      id: 'reporting' as const,
      title: 'Reporting Module',
      description: 'Create, manage, and submit directorate reports with comprehensive data entry forms and templates.',
      icon: BarChart3,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      features: [
        'Directorate-specific report forms',
        'Pre-filled report templates',
        'Data validation and submission',
        'Report history and tracking'
      ],
      stats: {
        label: 'Reports Created',
        value: '24',
        trend: '+12% this month'
      }
    },
    {
      id: 'archiving' as const,
      title: 'Archiving Module',
      description: 'Upload, organize, and manage passport and visa documents with advanced search and preview capabilities.',
      icon: Archive,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      features: [
        'Document upload and storage',
        'Advanced search and filtering',
        'Document preview and management',
        'Secure file organization'
      ],
      stats: {
        label: 'Documents Archived',
        value: '156',
        trend: '+8% this month'
      }
    }
  ]

  const recentActivity = [
    {
      id: 1,
      type: 'report',
      title: 'Monthly Visa Report submitted',
      time: '2 hours ago',
      icon: FileText,
      color: 'text-blue-600'
    },
    {
      id: 2,
      type: 'document',
      title: 'Passport documents uploaded',
      time: '1 day ago',
      icon: Upload,
      color: 'text-green-600'
    },
    {
      id: 3,
      type: 'system',
      title: 'Profile updated successfully',
      time: '3 days ago',
      icon: CheckCircle,
      color: 'text-gray-600'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-green-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">NIS REDAS</h1>
                <p className="text-sm text-gray-600">Nigeria Immigration Service</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-gray-900">
                  {currentTime.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
                <p className="text-xs text-gray-500">
                  {currentTime.toLocaleTimeString('en-US')}
                </p>
              </div>
              
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  3
                </span>
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User" />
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
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to NIS REDAS
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose your module to access the comprehensive reporting dashboard and archiving system 
            for Nigeria Immigration Service operations.
          </p>
        </div>

        {/* Module Selection */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {modules.map((module) => (
            <Card 
              key={module.id}
              className={`hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 ${module.borderColor} border-2`}
              onClick={() => handleModuleSelect(module.id)}
            >
              <CardHeader className={`${module.bgColor} rounded-t-lg`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${module.color} text-white`}>
                      <module.icon className="h-8 w-8" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">{module.title}</CardTitle>
                      <CardDescription className="text-gray-600 mt-1">
                        {module.description}
                      </CardDescription>
                    </div>
                  </div>
                  <ArrowRight className="h-6 w-6 text-gray-400" />
                </div>
              </CardHeader>
              
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600">{module.stats.label}</span>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-gray-900">{module.stats.value}</span>
                      <p className="text-xs text-green-600">{module.stats.trend}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-medium text-gray-900">Key Features:</h4>
                    <ul className="space-y-1">
                      {module.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button 
                    className={`w-full bg-gradient-to-r ${module.color} hover:opacity-90 transition-opacity`}
                    onClick={(e) => {
                      e.stopPropagation()
                      handleModuleSelect(module.id)
                    }}
                  >
                    Access {module.title}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>Recent Activity</span>
            </CardTitle>
            <CardDescription>
              Your latest actions across both modules
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={`p-2 rounded-full bg-gray-100`}>
                    <activity.icon className={`h-4 w-4 ${activity.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{activity.title}</p>
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Token Authentication Modal */}
      {selectedModule && (
        <TokenModal
          isOpen={showTokenModal}
          onClose={() => {
            setShowTokenModal(false)
            setSelectedModule(null)
          }}
          module={selectedModule}
          onSuccess={handleTokenSuccess}
        />
      )}
    </div>
  )
}
