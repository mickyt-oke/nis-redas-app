"use client"

import { useState, useMemo } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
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
import { Search, Filter, Eye, MoreHorizontal, Clock, CheckCircle, XCircle, AlertTriangle, FileText, Calendar, Users, TrendingUp } from 'lucide-react'
import { WorkflowItem, AdminRole } from '@/types/staff'
import { WorkflowDetails } from './workflow-details'
import { WorkflowAnalytics } from './workflow-analytics'

export function WorkflowManagement() {
  const [workflows, setWorkflows] = useState<WorkflowItem[]>([
    {
      id: 'wf-001',
      type: 'leave-application',
      title: 'Annual Leave - Adebayo Johnson',
      description: '14 days annual leave application for family vacation',
      submittedBy: 'Adebayo Johnson (NIS/2024/001)',
      submittedAt: '2024-01-20T10:30:00Z',
      currentLevel: 1,
      totalLevels: 3,
      status: 'pending',
      priority: 'medium',
      dueDate: '2024-01-25',
      assignedTo: 'Dr. Ahmed Musa (Supervisor)',
      relatedId: 'leave-001'
    },
    {
      id: 'wf-002',
      type: 'performance-review',
      title: 'Annual Performance Review - Fatima Abdullahi',
      description: '2023 annual performance evaluation',
      submittedBy: 'Mrs. Sarah Ibrahim (Supervisor)',
      submittedAt: '2024-01-18T14:15:00Z',
      currentLevel: 2,
      totalLevels: 2,
      status: 'in-progress',
      priority: 'high',
      dueDate: '2024-01-22',
      assignedTo: 'John Doe (Vetting Admin)',
      relatedId: 'perf-002'
    },
    {
      id: 'wf-003',
      type: 'posting-request',
      title: 'Transfer Request - Peter Jones',
      description: 'Request for transfer from Kano to Lagos Command',
      submittedBy: 'Peter Jones (NIS/2024/003)',
      submittedAt: '2024-01-15T09:20:00Z',
      currentLevel: 3,
      totalLevels: 4,
      status: 'in-progress',
      priority: 'low',
      dueDate: '2024-02-01',
      assignedTo: 'Super Admin',
      relatedId: 'transfer-001'
    },
    {
      id: 'wf-004',
      type: 'disciplinary-action',
      title: 'Disciplinary Review - Staff Misconduct',
      description: 'Review of reported misconduct case',
      submittedBy: 'Security Department',
      submittedAt: '2024-01-22T11:45:00Z',
      currentLevel: 1,
      totalLevels: 3,
      status: 'pending',
      priority: 'urgent',
      dueDate: '2024-01-24',
      assignedTo: 'Disciplinary Committee',
      relatedId: 'disc-001'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [selectedWorkflow, setSelectedWorkflow] = useState<WorkflowItem | null>(null)
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('pending')

  // Mock user role - in real app, this would come from auth context
  const userRole: AdminRole = 'super-admin'

  const filteredWorkflows = useMemo(() => {
    return workflows.filter(workflow => {
      const matchesSearch = searchTerm === '' ||
        workflow.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        workflow.submittedBy.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesStatus = statusFilter === 'all' || workflow.status === statusFilter
      const matchesType = typeFilter === 'all' || workflow.type === typeFilter
      const matchesPriority = priorityFilter === 'all' || workflow.priority === priorityFilter

      // Filter by tab
      const matchesTab = 
        (activeTab === 'pending' && workflow.status === 'pending') ||
        (activeTab === 'in-progress' && workflow.status === 'in-progress') ||
        (activeTab === 'completed' && (workflow.status === 'approved' || workflow.status === 'rejected')) ||
        (activeTab === 'all')

      return matchesSearch && matchesStatus && matchesType && matchesPriority && matchesTab
    })
  }, [workflows, searchTerm, statusFilter, typeFilter, priorityFilter, activeTab])

  const openDetails = (workflow: WorkflowItem) => {
    setSelectedWorkflow(workflow)
    setIsDetailsOpen(true)
  }

  const getStatusBadge = (status: WorkflowItem['status']) => {
    const variants = {
      pending: 'outline',
      'in-progress': 'secondary',
      approved: 'default',
      rejected: 'destructive',
    } as const
    const icons = {
      pending: Clock,
      'in-progress': AlertTriangle,
      approved: CheckCircle,
      rejected: XCircle,
    }
    const Icon = icons[status]
    return (
      <Badge variant={variants[status]} className="flex items-center space-x-1">
        <Icon className="h-3 w-3" />
        <span>{status.replace('-', ' ').toUpperCase()}</span>
      </Badge>
    )
  }

  const getPriorityBadge = (priority: WorkflowItem['priority']) => {
    const variants = {
      low: 'outline',
      medium: 'secondary',
      high: 'default',
      urgent: 'destructive',
    } as const
    return (
      <Badge variant={variants[priority]}>
        {priority.toUpperCase()}
      </Badge>
    )
  }

  const getTypeBadge = (type: WorkflowItem['type']) => {
    const colors = {
      'leave-application': 'bg-blue-100 text-blue-800',
      'performance-review': 'bg-green-100 text-green-800',
      'posting-request': 'bg-purple-100 text-purple-800',
      'disciplinary-action': 'bg-red-100 text-red-800',
    }
    return (
      <Badge className={colors[type]}>
        {type.replace('-', ' ').toUpperCase()}
      </Badge>
    )
  }

  const stats = [
    {
      title: 'Total Workflows',
      value: workflows.length.toString(),
      icon: FileText,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Pending',
      value: workflows.filter(w => w.status === 'pending').length.toString(),
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      title: 'In Progress',
      value: workflows.filter(w => w.status === 'in-progress').length.toString(),
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      title: 'Urgent Items',
      value: workflows.filter(w => w.priority === 'urgent').length.toString(),
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    }
  ]

  return (
    <div className="space-y-8 p-8">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Workflow Management</h1>
          <p className="text-gray-600 mt-2">
            Monitor and manage approval workflows across the organization
          </p>
        </div>
        <Badge variant="outline" className="text-lg px-4 py-2">
          {userRole.replace('-', ' ').toUpperCase()}
        </Badge>
      </div>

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

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pending" className="flex items-center space-x-2">
            <Clock className="h-4 w-4" />
            <span>Pending</span>
          </TabsTrigger>
          <TabsTrigger value="in-progress" className="flex items-center space-x-2">
            <AlertTriangle className="h-4 w-4" />
            <span>In Progress</span>
          </TabsTrigger>
          <TabsTrigger value="completed" className="flex items-center space-x-2">
            <CheckCircle className="h-4 w-4" />
            <span>Completed</span>
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center space-x-2">
            <TrendingUp className="h-4 w-4" />
            <span>Analytics</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Pending Workflows</CardTitle>
              <CardDescription>Items awaiting action or approval</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col lg:flex-row gap-4 mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search workflows..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-full lg:w-48">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="leave-application">Leave Application</SelectItem>
                    <SelectItem value="performance-review">Performance Review</SelectItem>
                    <SelectItem value="posting-request">Posting Request</SelectItem>
                    <SelectItem value="disciplinary-action">Disciplinary Action</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-full lg:w-48">
                    <SelectValue placeholder="Filter by priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Workflows Table */}
          <Card>
            <CardHeader>
              <CardTitle>Workflow Items ({filteredWorkflows.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Submitted By</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Assigned To</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredWorkflows.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={9} className="h-24 text-center text-gray-500">
                          No workflows found matching your criteria.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredWorkflows.map((workflow) => (
                        <TableRow key={workflow.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium text-sm">{workflow.title}</p>
                              <p className="text-xs text-gray-500 mt-1">{workflow.description}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            {getTypeBadge(workflow.type)}
                          </TableCell>
                          <TableCell className="text-sm">{workflow.submittedBy}</TableCell>
                          <TableCell>
                            {getPriorityBadge(workflow.priority)}
                          </TableCell>
                          <TableCell>
                            {getStatusBadge(workflow.status)}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-blue-600 h-2 rounded-full" 
                                  style={{ width: `${(workflow.currentLevel / workflow.totalLevels) * 100}%` }}
                                ></div>
                              </div>
                              <span className="text-xs text-gray-500 whitespace-nowrap">
                                {workflow.currentLevel}/{workflow.totalLevels}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className="text-sm">
                            {workflow.dueDate ? new Date(workflow.dueDate).toLocaleDateString() : 'N/A'}
                          </TableCell>
                          <TableCell className="text-sm">{workflow.assignedTo}</TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => openDetails(workflow)}>
                                  <Eye className="h-4 w-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>
                                  <CheckCircle className="h-4 w-4 mr-2" />
                                  Approve
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <XCircle className="h-4 w-4 mr-2" />
                                  Reject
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
        </TabsContent>

        <TabsContent value="in-progress" className="space-y-6">
          {/* Similar structure for in-progress workflows */}
          <Card>
            <CardHeader>
              <CardTitle>In Progress Workflows</CardTitle>
              <CardDescription>Items currently being processed</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Current Level</TableHead>
                      <TableHead>Assigned To</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredWorkflows.map((workflow) => (
                      <TableRow key={workflow.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium text-sm">{workflow.title}</p>
                            <p className="text-xs text-gray-500 mt-1">{workflow.description}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          {getTypeBadge(workflow.type)}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            Level {workflow.currentLevel} of {workflow.totalLevels}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{workflow.assignedTo}</TableCell>
                        <TableCell className="text-sm">
                          {workflow.dueDate ? new Date(workflow.dueDate).toLocaleDateString() : 'N/A'}
                        </TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm" onClick={() => openDetails(workflow)}>
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="completed" className="space-y-6">
          {/* Similar structure for completed workflows */}
          <Card>
            <CardHeader>
              <CardTitle>Completed Workflows</CardTitle>
              <CardDescription>Approved and rejected items</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Completed workflows will appear here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <WorkflowAnalytics workflows={workflows} />
        </TabsContent>
      </Tabs>

      {/* Workflow Details Dialog */}
      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Workflow Details</DialogTitle>
          </DialogHeader>
          {selectedWorkflow && (
            <WorkflowDetails 
              workflow={selectedWorkflow}
              userRole={userRole}
              onApprove={(id) => {
                setWorkflows(prev => prev.map(w => 
                  w.id === id ? { ...w, status: 'approved' } : w
                ))
                setIsDetailsOpen(false)
              }}
              onReject={(id) => {
                setWorkflows(prev => prev.map(w => 
                  w.id === id ? { ...w, status: 'rejected' } : w
                ))
                setIsDetailsOpen(false)
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
