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
import { Search, Filter, Plus, Edit, Eye, MoreHorizontal, Calendar, Clock, CheckCircle, XCircle, AlertTriangle } from 'lucide-react'
import { LeaveApplication } from '@/types/staff'
import { LeaveApplicationForm } from './leave-application-form'
import { LeaveApplicationDetails } from './leave-application-details'

export function LeaveManagement() {
  const [applications, setApplications] = useState<LeaveApplication[]>([
    {
      id: 'leave-001',
      staffId: 'NIS/2024/001',
      staffName: 'Adebayo Johnson',
      leaveType: 'annual',
      startDate: '2024-02-15',
      endDate: '2024-02-29',
      duration: 14,
      reason: 'Family vacation and personal rest',
      reliefOfficer: 'Fatima Abdullahi',
      contactAddress: '123 Victoria Island, Lagos',
      contactPhone: '+234-803-123-4567',
      status: 'pending',
      submittedAt: '2024-01-20T10:30:00Z',
      approvalWorkflow: [
        {
          level: 1,
          approverRole: 'Supervisor',
          status: 'pending'
        },
        {
          level: 2,
          approverRole: 'Vetting Admin',
          status: 'pending'
        },
        {
          level: 3,
          approverRole: 'Super Admin',
          status: 'pending'
        }
      ],
      attachments: []
    },
    {
      id: 'leave-002',
      staffId: 'NIS/2024/002',
      staffName: 'Fatima Abdullahi',
      leaveType: 'sick',
      startDate: '2024-01-25',
      endDate: '2024-01-27',
      duration: 3,
      reason: 'Medical treatment for fever',
      contactAddress: '456 Ahmadu Bello Way, Kano',
      contactPhone: '+234-803-234-5678',
      status: 'approved',
      submittedAt: '2024-01-24T14:15:00Z',
      approvalWorkflow: [
        {
          level: 1,
          approverRole: 'Supervisor',
          approverId: 'sup-001',
          approverName: 'Dr. Ahmed Musa',
          status: 'approved',
          comments: 'Medical certificate provided. Approved.',
          actionDate: '2024-01-24T16:30:00Z'
        }
      ],
      attachments: [
        {
          name: 'medical_certificate.pdf',
          url: '/documents/medical_cert_001.pdf',
          type: 'application/pdf'
        }
      ]
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [selectedApplication, setSelectedApplication] = useState<LeaveApplication | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingApplication, setEditingApplication] = useState<LeaveApplication | null>(null)

  const filteredApplications = useMemo(() => {
    return applications.filter(app => {
      const matchesSearch = searchTerm === '' ||
        app.staffName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.staffId.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = statusFilter === 'all' || app.status === statusFilter
      const matchesType = typeFilter === 'all' || app.leaveType === typeFilter

      return matchesSearch && matchesStatus && matchesType
    })
  }, [applications, searchTerm, statusFilter, typeFilter])

  const openDetails = (application: LeaveApplication) => {
    setSelectedApplication(application)
    setIsDetailsOpen(true)
  }

  const openEditForm = (application: LeaveApplication) => {
    setEditingApplication(application)
    setIsFormOpen(true)
  }

  const openAddForm = () => {
    setEditingApplication(null)
    setIsFormOpen(true)
  }

  const getStatusBadge = (status: LeaveApplication['status']) => {
    const variants = {
      pending: 'outline',
      approved: 'default',
      rejected: 'destructive',
      cancelled: 'secondary',
    } as const
    const icons = {
      pending: Clock,
      approved: CheckCircle,
      rejected: XCircle,
      cancelled: AlertTriangle,
    }
    const Icon = icons[status]
    return (
      <Badge variant={variants[status]} className="flex items-center space-x-1">
        <Icon className="h-3 w-3" />
        <span>{status.toUpperCase()}</span>
      </Badge>
    )
  }

  const getLeaveTypeBadge = (type: LeaveApplication['leaveType']) => {
    const colors = {
      annual: 'bg-blue-100 text-blue-800',
      sick: 'bg-red-100 text-red-800',
      maternity: 'bg-pink-100 text-pink-800',
      paternity: 'bg-green-100 text-green-800',
      compassionate: 'bg-purple-100 text-purple-800',
      study: 'bg-yellow-100 text-yellow-800',
      special: 'bg-gray-100 text-gray-800',
    }
    return (
      <Badge className={colors[type]}>
        {type.replace('-', ' ').toUpperCase()}
      </Badge>
    )
  }

  const stats = [
    {
      title: 'Total Applications',
      value: applications.length.toString(),
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Pending Approval',
      value: applications.filter(app => app.status === 'pending').length.toString(),
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      title: 'Approved',
      value: applications.filter(app => app.status === 'approved').length.toString(),
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Rejected',
      value: applications.filter(app => app.status === 'rejected').length.toString(),
      icon: XCircle,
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

      {/* Filters and Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Leave Applications</CardTitle>
          <CardDescription>
            Manage staff leave applications and approval workflow
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by staff name or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="annual">Annual</SelectItem>
                <SelectItem value="sick">Sick</SelectItem>
                <SelectItem value="maternity">Maternity</SelectItem>
                <SelectItem value="paternity">Paternity</SelectItem>
                <SelectItem value="compassionate">Compassionate</SelectItem>
                <SelectItem value="study">Study</SelectItem>
                <SelectItem value="special">Special</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={openAddForm}>
            <Plus className="h-4 w-4 mr-2" />
            New Application
          </Button>
        </CardContent>
      </Card>

      {/* Applications Table */}
      <Card>
        <CardHeader>
          <CardTitle>Applications ({filteredApplications.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Staff</TableHead>
                  <TableHead>Leave Type</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Submitted</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredApplications.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="h-24 text-center text-gray-500">
                      No leave applications found matching your criteria.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredApplications.map((application) => (
                    <TableRow key={application.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback>
                              {application.staffName.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm">{application.staffName}</p>
                            <p className="text-xs text-gray-500">{application.staffId}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getLeaveTypeBadge(application.leaveType)}
                      </TableCell>
                      <TableCell className="text-sm">{application.duration} days</TableCell>
                      <TableCell className="text-sm">
                        {new Date(application.startDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-sm">
                        {new Date(application.endDate).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(application.status)}
                      </TableCell>
                      <TableCell className="text-sm">
                        {new Date(application.submittedAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => openDetails(application)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            {application.status === 'pending' && (
                              <DropdownMenuItem onClick={() => openEditForm(application)}>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                              <Calendar className="h-4 w-4 mr-2" />
                              View Calendar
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

      {/* Application Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Leave Application Details</DialogTitle>
          </DialogHeader>
          {selectedApplication && (
            <LeaveApplicationDetails 
              application={selectedApplication}
              onApprove={(id, comments) => {
                setApplications(prev => prev.map(app => 
                  app.id === id ? { ...app, status: 'approved' } : app
                ))
                setIsDetailsOpen(false)
              }}
              onReject={(id, comments) => {
                setApplications(prev => prev.map(app => 
                  app.id === id ? { ...app, status: 'rejected' } : app
                ))
                setIsDetailsOpen(false)
              }}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Application Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingApplication ? 'Edit Leave Application' : 'New Leave Application'}
            </DialogTitle>
          </DialogHeader>
          <LeaveApplicationForm
            application={editingApplication}
            onSave={(applicationData) => {
              if (editingApplication) {
                setApplications(prev => prev.map(app => 
                  app.id === editingApplication.id ? { ...app, ...applicationData } : app
                ))
              } else {
                const newApplication: LeaveApplication = {
                  id: `leave-${Date.now()}`,
                  submittedAt: new Date().toISOString(),
                  status: 'pending',
                  approvalWorkflow: [
                    { level: 1, approverRole: 'Supervisor', status: 'pending' },
                    { level: 2, approverRole: 'Vetting Admin', status: 'pending' },
                    { level: 3, approverRole: 'Super Admin', status: 'pending' }
                  ],
                  attachments: [],
                  ...applicationData
                }
                setApplications(prev => [...prev, newApplication])
              }
              setIsFormOpen(false)
              setEditingApplication(null)
            }}
            onCancel={() => {
              setIsFormOpen(false)
              setEditingApplication(null)
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
