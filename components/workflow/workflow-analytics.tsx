"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts'
import { Badge } from '@/components/ui/badge'
import { Clock, CheckCircle, XCircle, AlertTriangle, TrendingUp, FileText } from 'lucide-react'
import { WorkflowItem } from '@/types/staff'

interface WorkflowAnalyticsProps {
  workflows: WorkflowItem[]
}

export function WorkflowAnalytics({ workflows }: WorkflowAnalyticsProps) {
  // Process data for charts
  const statusDistribution = [
    { status: 'Pending', count: workflows.filter(w => w.status === 'pending').length, color: '#F59E0B' },
    { status: 'In Progress', count: workflows.filter(w => w.status === 'in-progress').length, color: '#3B82F6' },
    { status: 'Approved', count: workflows.filter(w => w.status === 'approved').length, color: '#10B981' },
    { status: 'Rejected', count: workflows.filter(w => w.status === 'rejected').length, color: '#EF4444' }
  ]

  const typeDistribution = [
    { type: 'Leave Applications', count: workflows.filter(w => w.type === 'leave-application').length },
    { type: 'Performance Reviews', count: workflows.filter(w => w.type === 'performance-review').length },
    { type: 'Posting Requests', count: workflows.filter(w => w.type === 'posting-request').length },
    { type: 'Disciplinary Actions', count: workflows.filter(w => w.type === 'disciplinary-action').length }
  ]

  const priorityDistribution = [
    { priority: 'Urgent', count: workflows.filter(w => w.priority === 'urgent').length, color: '#EF4444' },
    { priority: 'High', count: workflows.filter(w => w.priority === 'high').length, color: '#F59E0B' },
    { priority: 'Medium', count: workflows.filter(w => w.priority === 'medium').length, color: '#3B82F6' },
    { priority: 'Low', count: workflows.filter(w => w.priority === 'low').length, color: '#6B7280' }
  ]

  // Mock monthly data for trends
  const monthlyTrends = [
    { month: 'Jan', submitted: 45, completed: 38, pending: 7 },
    { month: 'Feb', submitted: 52, completed: 48, pending: 4 },
    { month: 'Mar', submitted: 48, completed: 45, pending: 3 },
    { month: 'Apr', submitted: 55, completed: 50, pending: 5 },
    { month: 'May', submitted: 60, completed: 55, pending: 5 },
    { month: 'Jun', submitted: 58, completed: 52, pending: 6 }
  ]

  const averageProcessingTime = 3.2 // days
  const completionRate = 87.5 // percentage
  const totalWorkflows = workflows.length
  const overdueItems = workflows.filter(w => 
    w.dueDate && new Date(w.dueDate) < new Date() && (w.status === 'pending' || w.status === 'in-progress')
  ).length

  const stats = [
    {
      title: 'Total Workflows',
      value: totalWorkflows.toString(),
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Completion Rate',
      value: `${completionRate}%`,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Avg Processing Time',
      value: `${averageProcessingTime} days`,
      icon: Clock,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Overdue Items',
      value: overdueItems.toString(),
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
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
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5" />
              <span>Status Distribution</span>
            </CardTitle>
            <CardDescription>Current status of all workflows</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                count: { label: "Count", color: "#3B82F6" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ status, count }) => `${status}: ${count}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Type Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Workflow Types</span>
            </CardTitle>
            <CardDescription>Distribution by workflow type</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                count: { label: "Count", color: "#10B981" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={typeDistribution} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="type" type="category" width={120} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" fill="#10B981" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>Monthly Workflow Trends</span>
          </CardTitle>
          <CardDescription>Workflow submission and completion trends over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              submitted: { label: "Submitted", color: "#3B82F6" },
              completed: { label: "Completed", color: "#10B981" },
              pending: { label: "Pending", color: "#F59E0B" },
            }}
            className="h-[400px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="submitted" stroke="#3B82F6" strokeWidth={2} />
                <Line type="monotone" dataKey="completed" stroke="#10B981" strokeWidth={2} />
                <Line type="monotone" dataKey="pending" stroke="#F59E0B" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Priority Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5" />
              <span>Priority Distribution</span>
            </CardTitle>
            <CardDescription>Workflows by priority level</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {priorityDistribution.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="font-medium">{item.priority}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold">{item.count}</span>
                    <Badge variant="outline">
                      {Math.round((item.count / totalWorkflows) * 100)}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Metrics</CardTitle>
            <CardDescription>Key workflow performance indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Completion Rate</span>
                  <span className="text-sm font-bold text-green-600">{completionRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full" 
                    style={{ width: `${completionRate}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">On-Time Completion</span>
                  <span className="text-sm font-bold text-blue-600">92%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Approval Rate</span>
                  <span className="text-sm font-bold text-purple-600">85%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Key Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Key Insights & Recommendations</CardTitle>
          <CardDescription>Analysis and actionable insights from workflow data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-medium text-green-800 mb-2">High Completion Rate</h4>
              <p className="text-sm text-green-700">
                87.5% completion rate indicates efficient workflow processing.
              </p>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-2">Fast Processing</h4>
              <p className="text-sm text-blue-700">
                Average processing time of 3.2 days is within acceptable limits.
              </p>
            </div>
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="font-medium text-yellow-800 mb-2">Monitor Overdue Items</h4>
              <p className="text-sm text-yellow-700">
                {overdueItems} overdue items require immediate attention.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
