"use client"

import { useState, useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Search, Plus, Edit, Eye, MoreHorizontal, TrendingUp, TrendingDown, Award, AlertTriangle } from 'lucide-react'
import { PerformanceRecord } from '@/types/staff'
import { PerformanceForm } from './performance-form'
import { PerformanceDetails } from './performance-details'

export function PerformanceMonitoring() {
  const [records, setRecords] = useState<PerformanceRecord[]>([
    {
      id: 'perf-001',
      staffId: 'NIS/2024/001',
      period: '2023 Annual Review',
      rating: 'excellent',
      objectives: [
        {
          objective: 'Process passport applications efficiently',
          target: '95% within 6 weeks',
          achievement: '98% within 5 weeks',
          score: 95
        },
        {
          objective: 'Maintain customer satisfaction',
          target: '90% satisfaction rate',
          achievement: '94% satisfaction rate',
          score: 92
        },
        {
          objective: 'Complete training programs',
          target: '4 training sessions',
          achievement: '5 training sessions completed',
          score: 100
        }
      ],
      strengths: [
        'Excellent customer service skills',
        'Strong attention to detail',
        'Proactive in problem-solving',
        'Good leadership qualities'
      ],
      areasForImprovement: [
        'Time management during peak periods',
        'Digital literacy skills'
      ],
      trainingNeeds: [
        'Advanced Excel training',
        'Customer service excellence',
        'Leadership development'
      ],
      overallScore: 92,
      supervisorComments: 'Outstanding performance throughout the year. Shows great potential for leadership roles.',
      staffComments: 'Thank you for the feedback. I will work on the areas identified for improvement.',
      reviewerId: 'sup-001',
      reviewerName: 'Dr. Ahmed Musa',
      reviewDate: '2023-12-15',
      status: 'approved'
    },
    {
      id: 'perf-002',
      staffId: 'NIS/2024/002',
      period: '2023 Annual Review',
      rating: 'very-good',
      objectives: [
        {
          objective: 'Border security monitoring',
          target: '100% compliance with protocols',
          achievement: '98% compliance achieved',
          score: 88
        },
        {
          objective: 'Documentation accuracy',
          target: '99% accuracy rate',
          achievement: '97% accuracy rate',
          score: 85
        }
      ],
      strengths: [
        'Strong analytical skills',
        'Reliable and punctual',
        'Good team player'
      ],
      areasForImprovement: [
        'Communication skills',
        'Report writing'
      ],
      trainingNeeds: [
        'Communication skills workshop',
        'Report writing training'
      ],
      overallScore: 86,
      supervisorComments: 'Good performance with room for improvement in communication.',
      reviewerId: 'sup-002',
      reviewerName: 'Mrs. Sarah Ibrahim',
      reviewDate: '2023-12-10',
      status: 'approved'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [ratingFilter, setRatingFilter] = useState('all')
  const [periodFilter, setPeriodFilter] = useState('all')
  const [selectedRecord, setSelectedRecord] = useState<PerformanceRecord | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingRecord, setEditingRecord] = useState<PerformanceRecord | null>(null)

  const filteredRecords = useMemo(() => {
    return records.filter(record => {
      const matchesSearch = searchTerm === '' ||
        record.staffId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.period.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesRating = ratingFilter === 'all' || record.rating === ratingFilter
      const matchesPeriod = periodFilter === 'all' || record.period.includes(periodFilter)

      return matchesSearch && matchesRating && matchesPeriod
    })
  }, [records, searchTerm, ratingFilter, periodFilter])

  const openDetails = (record: PerformanceRecord) => {
    setSelectedRecord(record)
    setIsDetailsOpen(true)
  }

  const openEditForm = (record: PerformanceRecord) => {
    setEditingRecord(record)
    setIsFormOpen(true)
  }

  const openAddForm = () => {
    setEditingRecord(null)
    setIsFormOpen(true)
  }

  const getRatingBadge = (rating: PerformanceRecord['rating']) => {
    const variants = {
      excellent: 'default',
      'very-good': 'default',
      good: 'secondary',
      fair: 'outline',
      poor: 'destructive',
    } as const
    const icons = {
      excellent: Award,
      'very-good': TrendingUp,
      good: TrendingUp,
      fair: AlertTriangle,
      poor: TrendingDown,
    }
    const Icon = icons[rating]
    return (
      <Badge variant={variants[rating]} className="flex items-center space-x-1">
        <Icon className="h-3 w-3" />
        <span>{rating.replace('-', ' ').toUpperCase()}</span>
      </Badge>
    )
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 80) return 'text-blue-600'
    if (score >= 70) return 'text-yellow-600'
    if (score >= 60) return 'text-orange-600'
    return 'text-red-600'
  }

  const stats = [
    {
      title: 'Total Reviews',
      value: records.length.toString(),
      icon: Award,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Excellent Ratings',
      value: records.filter(r => r.rating === 'excellent').length.toString(),
      icon: Award,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Average Score',
      value: Math.round(records.reduce((sum, r) => sum + r.overallScore, 0) / records.length).toString(),
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Pending Reviews',
      value: records.filter(r => r.status === 'draft').length.toString(),
      icon: AlertTriangle,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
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

      {/* Filters and Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Reviews</CardTitle>
          <CardDescription>
            Monitor and manage staff performance evaluations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by staff ID or period..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={ratingFilter} onValueChange={setRatingFilter}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Filter by rating" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Ratings</SelectItem>
                <SelectItem value="excellent">Excellent</SelectItem>
                <SelectItem value="very-good">Very Good</SelectItem>
                <SelectItem value="good">Good</SelectItem>
                <SelectItem value="fair">Fair</SelectItem>
                <SelectItem value="poor">Poor</SelectItem>
              </SelectContent>
            </Select>

            <Select value={periodFilter} onValueChange={setPeriodFilter}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Filter by period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Periods</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
                <SelectItem value="2022">2022</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={openAddForm}>
            <Plus className="h-4 w-4 mr-2" />
            New Review
          </Button>
        </CardContent>
      </Card>

      {/* Performance Records Table */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Records ({filteredRecords.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Staff</TableHead>
                  <TableHead>Period</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead>Overall Score</TableHead>
                  <TableHead>Reviewer</TableHead>
                  <TableHead>Review Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRecords.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="h-24 text-center text-gray-500">
                      No performance records found matching your criteria.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredRecords.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {record.staffId.split('/')[2]}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm">{record.staffId}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{record.period}</TableCell>
                      <TableCell>
                        {getRatingBadge(record.rating)}
                      </TableCell>
                      <TableCell>
                        <span className={`font-bold ${getScoreColor(record.overallScore)}`}>
                          {record.overallScore}%
                        </span>
                      </TableCell>
                      <TableCell className="text-sm">{record.reviewerName}</TableCell>
                      <TableCell className="text-sm">
                        {new Date(record.reviewDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <Badge variant={
                          record.status === 'approved' ? 'default' :
                          record.status === 'submitted' ? 'outline' : 'secondary'
                        }>
                          {record.status.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => openDetails(record)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => openEditForm(record)}>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                              <Award className="h-4 w-4 mr-2" />
                              Generate Report
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Performance Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Performance Review Details</DialogTitle>
          </DialogHeader>
          {selectedRecord && <PerformanceDetails record={selectedRecord} />}
        </DialogContent>
      </Dialog>

      {/* Performance Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingRecord ? 'Edit Performance Review' : 'New Performance Review'}
            </DialogTitle>
          </DialogHeader>
          <PerformanceForm
            record={editingRecord}
            onSave={(recordData) => {
              if (editingRecord) {
                setRecords(prev => prev.map(r => 
                  r.id === editingRecord.id ? { ...r, ...recordData } : r
                ))
              } else {
                const newRecord: PerformanceRecord = {
                  id: `perf-${Date.now()}`,
                  reviewDate: new Date().toISOString().split('T')[0],
                  status: 'draft',
                  ...recordData
                }
                setRecords(prev => [...prev, newRecord])
              }
              setIsFormOpen(false)
              setEditingRecord(null)
            }}
            onCancel={() => {
              setIsFormOpen(false)
              setEditingRecord(null)
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
