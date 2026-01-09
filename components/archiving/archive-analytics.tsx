"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, BarChart, Bar, LineChart, Line, ResponsiveContainer } from 'recharts'
import { FileText, HardDrive, TrendingUp, Users, Clock, Shield, AlertTriangle, CheckCircle } from 'lucide-react'
import { ArchiveStats } from '@/types/archiving'

// Mock analytics data
const mockStats: ArchiveStats = {
  totalDocuments: 1247,
  totalSize: 15728640000, // ~15GB
  documentsThisMonth: 89,
  storageUsed: 15728640000,
  storageLimit: 53687091200, // ~50GB
  ocrQueueSize: 3,
  backupStatus: 'healthy'
}

const documentTypeData = [
  { name: 'PDF', value: 45, count: 561, color: '#8884d8' },
  { name: 'Word', value: 25, count: 312, color: '#82ca9d' },
  { name: 'Excel', value: 15, count: 187, color: '#ffc658' },
  { name: 'Images', value: 10, count: 125, color: '#ff7300' },
  { name: 'Others', value: 5, count: 62, color: '#00ff00' }
]

const monthlyUploadData = [
  { month: 'Jul', uploads: 45, size: 2.1 },
  { month: 'Aug', uploads: 52, size: 2.8 },
  { month: 'Sep', uploads: 38, size: 1.9 },
  { month: 'Oct', uploads: 67, size: 3.2 },
  { month: 'Nov', uploads: 71, size: 3.8 },
  { month: 'Dec', uploads: 89, size: 4.1 }
]

const departmentActivityData = [
  { department: 'Finance', documents: 234, percentage: 18.8 },
  { department: 'HR', documents: 198, percentage: 15.9 },
  { department: 'Investigation', documents: 156, percentage: 12.5 },
  { department: 'Visa', documents: 143, percentage: 11.5 },
  { department: 'ICT', documents: 132, percentage: 10.6 },
  { department: 'Others', documents: 384, percentage: 30.7 }
]

const storageGrowthData = [
  { month: 'Jan', storage: 8.2 },
  { month: 'Feb', storage: 9.1 },
  { month: 'Mar', storage: 9.8 },
  { month: 'Apr', storage: 10.5 },
  { month: 'May', storage: 11.3 },
  { month: 'Jun', storage: 12.1 },
  { month: 'Jul', storage: 12.9 },
  { month: 'Aug', storage: 13.7 },
  { month: 'Sep', storage: 14.2 },
  { month: 'Oct', storage: 14.8 },
  { month: 'Nov', storage: 15.3 },
  { month: 'Dec', storage: 15.7 }
]

export function ArchiveAnalytics() {
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
  }

  const storagePercentage = (mockStats.storageUsed / mockStats.storageLimit) * 100

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Archive Analytics</h2>
        <p className="text-muted-foreground">
          Comprehensive insights into document archive usage and trends
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Documents</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockStats.totalDocuments.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +{mockStats.documentsThisMonth} this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatBytes(mockStats.storageUsed)}</div>
            <div className="mt-2">
              <Progress value={storagePercentage} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {storagePercentage.toFixed(1)}% of {formatBytes(mockStats.storageLimit)}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Growth</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{mockStats.documentsThisMonth}</div>
            <p className="text-xs text-muted-foreground">
              Documents uploaded this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Status</CardTitle>
            <div className="flex items-center space-x-1">
              {mockStats.backupStatus === 'healthy' ? (
                <CheckCircle className="h-4 w-4 text-green-500" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <Badge variant={mockStats.backupStatus === 'healthy' ? 'default' : 'secondary'}>
                {mockStats.backupStatus === 'healthy' ? 'Healthy' : 'Warning'}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              OCR Queue: {mockStats.ocrQueueSize} pending
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Document Type Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Document Type Distribution</CardTitle>
            <CardDescription>
              Breakdown of documents by file type
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: {
                  label: "Documents",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={documentTypeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {documentTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="mt-4 space-y-2">
              {documentTypeData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    />
                    <span>{item.name}</span>
                  </div>
                  <span className="font-medium">{item.count} files</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Upload Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Upload Trends</CardTitle>
            <CardDescription>
              Document uploads and storage growth over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                uploads: {
                  label: "Uploads",
                  color: "hsl(var(--chart-1))",
                },
                size: {
                  label: "Size (GB)",
                  color: "hsl(var(--chart-2))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyUploadData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area 
                    type="monotone" 
                    dataKey="uploads" 
                    stackId="1"
                    stroke="var(--color-uploads)" 
                    fill="var(--color-uploads)" 
                    fillOpacity={0.6}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Department Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Department Activity</CardTitle>
            <CardDescription>
              Document uploads by department
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                documents: {
                  label: "Documents",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={departmentActivityData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="department" type="category" width={80} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="documents" fill="var(--color-documents)" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Storage Growth */}
        <Card>
          <CardHeader>
            <CardTitle>Storage Growth</CardTitle>
            <CardDescription>
              Archive storage usage over the past year
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                storage: {
                  label: "Storage (GB)",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={storageGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line 
                    type="monotone" 
                    dataKey="storage" 
                    stroke="var(--color-storage)" 
                    strokeWidth={2}
                    dot={{ fill: "var(--color-storage)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* System Health */}
      <Card>
        <CardHeader>
          <CardTitle>System Health & Status</CardTitle>
          <CardDescription>
            Current status of archive system components
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <CheckCircle className="h-8 w-8 text-green-500" />
              <div>
                <h3 className="font-semibold">Backup System</h3>
                <p className="text-sm text-gray-500">Last backup: 2 hours ago</p>
                <Badge variant="default" className="mt-1">Healthy</Badge>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <Clock className="h-8 w-8 text-yellow-500" />
              <div>
                <h3 className="font-semibold">OCR Processing</h3>
                <p className="text-sm text-gray-500">{mockStats.ocrQueueSize} documents in queue</p>
                <Badge variant="secondary" className="mt-1">Processing</Badge>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <Shield className="h-8 w-8 text-blue-500" />
              <div>
                <h3 className="font-semibold">Security Scan</h3>
                <p className="text-sm text-gray-500">Last scan: 1 day ago</p>
                <Badge variant="default" className="mt-1">Clean</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
