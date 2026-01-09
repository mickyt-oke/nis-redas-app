"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts'
import { Badge } from '@/components/ui/badge'
import { Users, TrendingUp, Award, Calendar, MapPin, Briefcase } from 'lucide-react'

const staffDistributionData = [
  { category: 'Headquarters', count: 450, percentage: 35 },
  { category: 'Zone', count: 380, percentage: 30 },
  { category: 'Command', count: 445, percentage: 35 }
]

const rankDistributionData = [
  { rank: 'CG/DCG/ACG', count: 15, color: '#8B5CF6' },
  { rank: 'Comptroller', count: 45, color: '#3B82F6' },
  { rank: 'Superintendent', count: 120, color: '#10B981' },
  { rank: 'Immigration Officer', count: 380, color: '#F59E0B' },
  { rank: 'Inspector/Assistant', count: 720, color: '#EF4444' }
]

const performanceTrendData = [
  { month: 'Jan', excellent: 45, veryGood: 120, good: 180, fair: 80, poor: 15 },
  { month: 'Feb', excellent: 52, veryGood: 125, good: 175, fair: 75, poor: 13 },
  { month: 'Mar', excellent: 48, veryGood: 130, good: 170, fair: 78, poor: 14 },
  { month: 'Apr', excellent: 55, veryGood: 135, good: 165, fair: 72, poor: 13 },
  { month: 'May', excellent: 60, veryGood: 140, good: 160, fair: 70, poor: 10 },
  { month: 'Jun', excellent: 58, veryGood: 145, good: 155, fair: 68, poor: 12 }
]

const leaveAnalyticsData = [
  { month: 'Jan', annual: 45, sick: 12, maternity: 8, other: 5 },
  { month: 'Feb', annual: 38, sick: 15, maternity: 6, other: 4 },
  { month: 'Mar', annual: 42, sick: 18, maternity: 7, other: 6 },
  { month: 'Apr', annual: 55, sick: 14, maternity: 9, other: 7 },
  { month: 'May', annual: 48, sick: 16, maternity: 5, other: 8 },
  { month: 'Jun', annual: 52, sick: 13, maternity: 8, other: 6 }
]

const ageDistributionData = [
  { ageGroup: '20-30', count: 280, percentage: 22 },
  { ageGroup: '31-40', count: 420, percentage: 33 },
  { ageGroup: '41-50', count: 380, percentage: 30 },
  { ageGroup: '51-60', count: 192, percentage: 15 }
]

const serviceYearsData = [
  { years: '0-5', count: 340, color: '#3B82F6' },
  { years: '6-10', count: 280, color: '#10B981' },
  { years: '11-15', count: 220, color: '#F59E0B' },
  { years: '16-20', count: 180, color: '#EF4444' },
  { years: '21+', count: 260, color: '#8B5CF6' }
]

export function StaffAnalytics() {
  const totalStaff = staffDistributionData.reduce((sum, item) => sum + item.count, 0)
  const averagePerformance = 78.5
  const totalOnLeave = 89
  const retirementDue = 45

  const stats = [
    {
      title: 'Total Staff',
      value: totalStaff.toLocaleString(),
      change: '+2.5%',
      changeType: 'positive' as const,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Avg Performance',
      value: `${averagePerformance}%`,
      change: '+3.2%',
      changeType: 'positive' as const,
      icon: Award,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Currently on Leave',
      value: totalOnLeave.toString(),
      change: '+12',
      changeType: 'neutral' as const,
      icon: Calendar,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      title: 'Retirement Due',
      value: retirementDue.toString(),
      change: '+8',
      changeType: 'neutral' as const,
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Staff Distribution by Category */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5" />
              <span>Staff Distribution by Category</span>
            </CardTitle>
            <CardDescription>Distribution across headquarters, zones, and commands</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                headquarters: { label: "Headquarters", color: "#3B82F6" },
                zone: { label: "Zone", color: "#10B981" },
                command: { label: "Command", color: "#F59E0B" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={staffDistributionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Rank Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Briefcase className="h-5 w-5" />
              <span>Rank Distribution</span>
            </CardTitle>
            <CardDescription>Staff distribution across different ranks</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                count: { label: "Count", color: "#8B5CF6" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={rankDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ rank, count }) => `${rank}: ${count}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {rankDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Performance Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="h-5 w-5" />
            <span>Performance Trends</span>
          </CardTitle>
          <CardDescription>Monthly performance rating distribution</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              excellent: { label: "Excellent", color: "#10B981" },
              veryGood: { label: "Very Good", color: "#3B82F6" },
              good: { label: "Good", color: "#F59E0B" },
              fair: { label: "Fair", color: "#EF4444" },
              poor: { label: "Poor", color: "#6B7280" },
            }}
            className="h-[400px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area type="monotone" dataKey="excellent" stackId="1" stroke="#10B981" fill="#10B981" />
                <Area type="monotone" dataKey="veryGood" stackId="1" stroke="#3B82F6" fill="#3B82F6" />
                <Area type="monotone" dataKey="good" stackId="1" stroke="#F59E0B" fill="#F59E0B" />
                <Area type="monotone" dataKey="fair" stackId="1" stroke="#EF4444" fill="#EF4444" />
                <Area type="monotone" dataKey="poor" stackId="1" stroke="#6B7280" fill="#6B7280" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leave Analytics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Leave Analytics</span>
            </CardTitle>
            <CardDescription>Monthly leave applications by type</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                annual: { label: "Annual", color: "#3B82F6" },
                sick: { label: "Sick", color: "#EF4444" },
                maternity: { label: "Maternity", color: "#EC4899" },
                other: { label: "Other", color: "#6B7280" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={leaveAnalyticsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="annual" stroke="#3B82F6" strokeWidth={2} />
                  <Line type="monotone" dataKey="sick" stroke="#EF4444" strokeWidth={2} />
                  <Line type="monotone" dataKey="maternity" stroke="#EC4899" strokeWidth={2} />
                  <Line type="monotone" dataKey="other" stroke="#6B7280" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Age Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Age Distribution</span>
            </CardTitle>
            <CardDescription>Staff distribution by age groups</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                count: { label: "Count", color: "#8B5CF6" },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ageDistributionData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="ageGroup" type="category" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="count" fill="#8B5CF6" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Service Years Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5" />
            <span>Years of Service Distribution</span>
          </CardTitle>
          <CardDescription>Staff distribution by years of service</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {serviceYearsData.map((item, index) => (
              <div key={index} className="text-center p-4 border rounded-lg">
                <div 
                  className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-white font-bold text-lg"
                  style={{ backgroundColor: item.color }}
                >
                  {item.count}
                </div>
                <p className="font-medium text-sm">{item.years} years</p>
                <p className="text-xs text-gray-500">
                  {Math.round((item.count / totalStaff) * 100)}%
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Key Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Key Insights</CardTitle>
          <CardDescription>Important observations and recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-medium text-green-800 mb-2">Performance Excellence</h4>
              <p className="text-sm text-green-700">
                24% of staff achieved excellent ratings, showing strong organizational performance.
              </p>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-800 mb-2">Balanced Distribution</h4>
              <p className="text-sm text-blue-700">
                Staff are evenly distributed across categories, ensuring operational balance.
              </p>
            </div>
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="font-medium text-yellow-800 mb-2">Succession Planning</h4>
              <p className="text-sm text-yellow-700">
                45 staff due for retirement require succession planning and knowledge transfer.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
