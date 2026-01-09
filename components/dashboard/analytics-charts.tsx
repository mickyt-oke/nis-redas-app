"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'

const monthlyData = [
  { month: 'Jan', documents: 1200, approved: 980, rejected: 120, pending: 100 },
  { month: 'Feb', documents: 1350, approved: 1100, rejected: 150, pending: 100 },
  { month: 'Mar', documents: 1180, approved: 950, rejected: 130, pending: 100 },
  { month: 'Apr', documents: 1420, approved: 1200, rejected: 120, pending: 100 },
  { month: 'May', documents: 1680, approved: 1400, rejected: 180, pending: 100 },
  { month: 'Jun', documents: 1520, approved: 1250, rejected: 170, pending: 100 },
]

const documentTypes = [
  { name: 'Passport', value: 45, color: '#0088FE' },
  { name: 'Visa', value: 30, color: '#00C49F' },
  { name: 'Renewal', value: 15, color: '#FFBB28' },
  { name: 'Replacement', value: 10, color: '#FF8042' },
]

const processingTrend = [
  { day: 'Mon', processed: 120, average: 110 },
  { day: 'Tue', processed: 135, average: 115 },
  { day: 'Wed', processed: 98, average: 105 },
  { day: 'Thu', processed: 142, average: 120 },
  { day: 'Fri', processed: 156, average: 125 },
  { day: 'Sat', processed: 89, average: 95 },
  { day: 'Sun', processed: 67, average: 75 },
]

export default function AnalyticsCharts() {
  return (
    <>
      {/* Document Processing Trends */}
      <Card>
        <CardHeader>
          <CardTitle>Document Processing Trends</CardTitle>
          <CardDescription>Monthly document processing statistics</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              documents: {
                label: "Total Documents",
                color: "hsl(var(--chart-1))",
              },
              approved: {
                label: "Approved",
                color: "hsl(var(--chart-2))",
              },
              rejected: {
                label: "Rejected",
                color: "hsl(var(--chart-3))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="approved" fill="var(--color-approved)" name="Approved" />
                <Bar dataKey="rejected" fill="var(--color-rejected)" name="Rejected" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Document Types Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Document Types Distribution</CardTitle>
          <CardDescription>Breakdown of document types processed</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              passport: {
                label: "Passport",
                color: "#0088FE",
              },
              visa: {
                label: "Visa",
                color: "#00C49F",
              },
              renewal: {
                label: "Renewal",
                color: "#FFBB28",
              },
              replacement: {
                label: "Replacement",
                color: "#FF8042",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={documentTypes}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {documentTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Weekly Processing Performance */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Weekly Processing Performance</CardTitle>
          <CardDescription>Daily processing vs average performance</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              processed: {
                label: "Processed",
                color: "hsl(var(--chart-1))",
              },
              average: {
                label: "Average",
                color: "hsl(var(--chart-2))",
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={processingTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line 
                  type="monotone" 
                  dataKey="processed" 
                  stroke="var(--color-processed)" 
                  strokeWidth={2}
                  name="Processed"
                />
                <Line 
                  type="monotone" 
                  dataKey="average" 
                  stroke="var(--color-average)" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Average"
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </>
  )
}
