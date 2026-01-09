"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FileText, Upload, Search, BarChart3, Archive, User, Bell, LogOut, Shield } from 'lucide-react'
import Link from 'next/link'

export function UserDashboard() {
  const stats = [
    { title: 'Documents Uploaded', value: '24', change: '+12%', icon: Upload },
    { title: 'Reports Generated', value: '8', change: '+5%', icon: FileText },
    { title: 'Pending Reviews', value: '3', change: '-2%', icon: Bell },
    { title: 'Archived Files', value: '156', change: '+8%', icon: Archive },
  ]

  const quickActions = [
    {
      title: 'Upload Documents',
      description: 'Upload passport or visa documents',
      icon: Upload,
      href: '/dashboard/user/upload',
      color: 'bg-blue-500'
    },
    {
      title: 'Manage Documents',
      description: 'View and manage uploaded documents',
      icon: Archive,
      href: '/dashboard/user/documents',
      color: 'bg-purple-500'
    },
    {
      title: 'Create Report',
      description: 'Generate a new report entry',
      icon: FileText,
      href: '/dashboard/user/reports/new', // Updated link for user report entry
      color: 'bg-green-500'
    },
    {
      title: 'Search Archive',
      description: 'Search through archived documents',
      icon: Search,
      href: '/dashboard/user/search',
      color: 'bg-orange-500'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-green-600" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">NIS REDAS</h1>
                <Badge variant="secondary">User Dashboard</Badge>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <User className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/">
                  <LogOut className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, John Doe
          </h1>
          <p className="text-gray-600">
            Manage your documents and reports efficiently
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <Link href={action.href}>
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg ${action.color} flex items-center justify-center mb-4`}>
                      <action.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{action.title}</CardTitle>
                    <CardDescription>{action.description}</CardDescription>
                  </CardHeader>
                </Link>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Recent Documents</CardTitle>
              <CardDescription>Your recently uploaded documents</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'Passport_Application_001.pdf', date: '2 hours ago', status: 'Processing' },
                  { name: 'Visa_Document_045.pdf', date: '1 day ago', status: 'Approved' },
                  { name: 'ID_Verification_023.jpg', date: '3 days ago', status: 'Archived' },
                ].map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{doc.name}</p>
                      <p className="text-xs text-gray-500">{doc.date}</p>
                    </div>
                    <Badge variant={doc.status === 'Approved' ? 'default' : 'secondary'}>
                      {doc.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Reports</CardTitle>
              <CardDescription>Your recently generated reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'Monthly Passport Report', date: '1 day ago', type: 'Passport' },
                  { name: 'Visa Processing Summary', date: '3 days ago', type: 'Visa' },
                  { name: 'Weekly Activity Report', date: '1 week ago', type: 'Activity' },
                ].map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{report.name}</p>
                      <p className="text-xs text-gray-500">{report.date}</p>
                    </div>
                    <Badge variant="outline">{report.type}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
