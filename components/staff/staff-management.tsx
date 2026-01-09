"use client"

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Users, FileText, TrendingUp, Calendar, UserCheck, AlertTriangle } from 'lucide-react'
import { NominalRoll } from './nominal-roll'
import { LeaveManagement } from './leave-management'
import { PerformanceMonitoring } from './performance-monitoring'
import { StaffAnalytics } from './staff-analytics'

export function StaffManagement() {
  const [activeTab, setActiveTab] = useState('nominal-roll')

  const stats = [
    {
      title: 'Total Staff',
      value: '2,847',
      change: '+12',
      changeType: 'positive' as const,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Active Staff',
      value: '2,734',
      change: '+8',
      changeType: 'positive' as const,
      icon: UserCheck,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'On Leave',
      value: '89',
      change: '+5',
      changeType: 'neutral' as const,
      icon: Calendar,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      title: 'Pending Reviews',
      value: '156',
      change: '-12',
      changeType: 'negative' as const,
      icon: FileText,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Performance Issues',
      value: '23',
      change: '-3',
      changeType: 'negative' as const,
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      title: 'High Performers',
      value: '342',
      change: '+18',
      changeType: 'positive' as const,
      icon: TrendingUp,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100'
    }
  ]

  return (
    <div className="space-y-8 p-8">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Staff Management</h1>
          <p className="text-gray-600 mt-2">
            Comprehensive staff records, performance monitoring, and leave management
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="flex items-center mt-1">
                <Badge 
                  variant={
                    stat.changeType === 'positive' ? 'default' : 
                    stat.changeType === 'negative' ? 'destructive' : 'secondary'
                  }
                  className="text-xs"
                >
                  {stat.change}
                </Badge>
                <span className="text-xs text-gray-500 ml-2">this month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="nominal-roll" className="flex items-center space-x-2">
            <Users className="h-4 w-4" />
            <span>Nominal Roll</span>
          </TabsTrigger>
          <TabsTrigger value="leave-management" className="flex items-center space-x-2">
            <Calendar className="h-4 w-4" />
            <span>Leave Management</span>
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center space-x-2">
            <TrendingUp className="h-4 w-4" />
            <span>Performance</span>
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center space-x-2">
            <FileText className="h-4 w-4" />
            <span>Analytics</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="nominal-roll" className="space-y-6">
          <NominalRoll />
        </TabsContent>

        <TabsContent value="leave-management" className="space-y-6">
          <LeaveManagement />
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <PerformanceMonitoring />
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <StaffAnalytics />
        </TabsContent>
      </Tabs>
    </div>
  )
}
