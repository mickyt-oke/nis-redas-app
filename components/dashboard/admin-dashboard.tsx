"use client"

import { lazy, Suspense } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Users, FileText, TrendingUp, Clock, CheckCircle, XCircle, Archive, AlertTriangle, BarChart3, PieChart, Activity } from 'lucide-react'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

// Lazy load heavy components
const AnalyticsCharts = lazy(() => import('./analytics-charts'))
const RecentActivity = lazy(() => import('./recent-activity'))
const WorkflowStatus = lazy(() => import('./workflow-status'))

export function AdminDashboard() {
  const stats = [
    {
      title: 'Total Documents',
      value: '12,847',
      change: '+12.5%',
      changeType: 'positive' as const,
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Active Users',
      value: '2,341',
      change: '+8.2%',
      changeType: 'positive' as const,
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Pending Approvals',
      value: '156',
      change: '-5.1%',
      changeType: 'negative' as const,
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      title: 'Processing Rate',
      value: '94.2%',
      change: '+2.1%',
      changeType: 'positive' as const,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Approved Today',
      value: '89',
      change: '+15.3%',
      changeType: 'positive' as const,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Rejected Today',
      value: '12',
      change: '-8.7%',
      changeType: 'negative' as const,
      icon: XCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      title: 'Archived Documents',
      value: '8,934',
      change: '+3.4%',
      changeType: 'positive' as const,
      icon: Archive,
      color: 'text-gray-600',
      bgColor: 'bg-gray-100'
    },
    {
      title: 'System Alerts',
      value: '7',
      change: '+2',
      changeType: 'neutral' as const,
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ]

  const quickActions = [
    {
      title: 'Document Review',
      description: 'Review pending documents',
      icon: FileText,
      href: '/dashboard/admin/documents?status=pending',
      count: 156
    },
    {
      title: 'User Management',
      description: 'Manage system users',
      icon: Users,
      href: '/dashboard/admin/users',
      count: 23
    },
    {
      title: 'System Analytics',
      description: 'View detailed analytics',
      icon: BarChart3,
      href: '/dashboard/admin/analytics',
      count: null
    },
    {
      title: 'Workflow Management',
      description: 'Configure workflows',
      icon: Activity,
      href: '/dashboard/admin/workflow',
      count: 5
    }
  ]

  return (
    <div className="space-y-8 p-8">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Overview of system performance and key metrics
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <PieChart className="h-4 w-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <BarChart3 className="h-4 w-4 mr-2" />
            View Analytics
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                <span className="text-xs text-gray-500 ml-2">from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common administrative tasks and shortcuts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className="h-auto p-4 flex flex-col items-start space-y-2 hover:bg-gray-50"
                asChild
              >
                <a href={action.href}>
                  <div className="flex items-center justify-between w-full">
                    <action.icon className="h-5 w-5 text-gray-600" />
                    {action.count && (
                      <Badge variant="secondary" className="text-xs">
                        {action.count}
                      </Badge>
                    )}
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-sm">{action.title}</p>
                    <p className="text-xs text-gray-500">{action.description}</p>
                  </div>
                </a>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Suspense fallback={<LoadingSpinner text="Loading analytics..." />}>
          <AnalyticsCharts />
        </Suspense>
        
        <Suspense fallback={<LoadingSpinner text="Loading workflow status..." />}>
          <WorkflowStatus />
        </Suspense>
      </div>

      {/* Recent Activity */}
      <Suspense fallback={<LoadingSpinner text="Loading recent activity..." />}>
        <RecentActivity />
      </Suspense>
    </div>
  )
}
