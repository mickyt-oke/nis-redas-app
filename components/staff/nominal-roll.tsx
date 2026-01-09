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
import { Search, Filter, Plus, Edit, Eye, MoreHorizontal, Download, Upload, UserPlus } from 'lucide-react'
import { Staff } from '@/types/staff'
import { StaffProfile } from './staff-profile'
import { StaffForm } from './staff-form'

export function NominalRoll() {
  const [staff, setStaff] = useState<Staff[]>([
    {
      id: 'staff-001',
      staffId: 'NIS/2024/001',
      firstName: 'Adebayo',
      lastName: 'Johnson',
      middleName: 'Olumide',
      email: 'adebayo.johnson@immigration.gov.ng',
      phone: '+234-803-123-4567',
      dateOfBirth: '1985-03-15',
      gender: 'male',
      maritalStatus: 'married',
      nationality: 'Nigerian',
      stateOfOrigin: 'Lagos',
      localGovernment: 'Ikeja',
      address: '123 Victoria Island, Lagos',
      nextOfKin: {
        name: 'Folake Johnson',
        relationship: 'Wife',
        phone: '+234-803-123-4568',
        address: '123 Victoria Island, Lagos'
      },
      rank: 'Assistant Superintendent',
      gradeLevel: 'GL-12',
      dateOfEnlistment: '2010-06-01',
      yearsOfService: 14,
      currentPosting: {
        command: 'Lagos State Command',
        zone: 'Zone A',
        department: 'Passport Division',
        position: 'Unit Head',
        datePosted: '2023-01-15'
      },
      previousPostings: [],
      disposition: 'active',
      performanceRating: 'excellent',
      lastAppraisal: '2023-12-01',
      disciplinaryRecords: [],
      annualLeaveBalance: 21,
      sickLeaveBalance: 10,
      userCategory: 'command',
      status: 'active',
      createdAt: '2024-01-01',
      updatedAt: '2024-01-15'
    },
    {
      id: 'staff-002',
      staffId: 'NIS/2024/002',
      firstName: 'Fatima',
      lastName: 'Abdullahi',
      email: 'fatima.abdullahi@immigration.gov.ng',
      phone: '+234-803-234-5678',
      dateOfBirth: '1988-07-22',
      gender: 'female',
      maritalStatus: 'single',
      nationality: 'Nigerian',
      stateOfOrigin: 'Kano',
      localGovernment: 'Kano Municipal',
      address: '456 Ahmadu Bello Way, Kano',
      nextOfKin: {
        name: 'Musa Abdullahi',
        relationship: 'Father',
        phone: '+234-803-234-5679',
        address: '456 Ahmadu Bello Way, Kano'
      },
      rank: 'Immigration Inspector',
      gradeLevel: 'GL-10',
      dateOfEnlistment: '2015-09-01',
      yearsOfService: 9,
      currentPosting: {
        command: 'Kano State Command',
        zone: 'Zone B',
        department: 'Border Control',
        position: 'Immigration Officer',
        datePosted: '2022-06-01'
      },
      previousPostings: [],
      disposition: 'active',
      performanceRating: 'very-good',
      lastAppraisal: '2023-11-15',
      disciplinaryRecords: [],
      annualLeaveBalance: 18,
      sickLeaveBalance: 12,
      maternityLeaveBalance: 90,
      userCategory: 'zone',
      status: 'active',
      createdAt: '2024-01-01',
      updatedAt: '2024-01-10'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [rankFilter, setRankFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [dispositionFilter, setDispositionFilter] = useState('all')
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null)

  const filteredStaff = useMemo(() => {
    return staff.filter(member => {
      const matchesSearch = searchTerm === '' ||
        member.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.staffId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.email.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesRank = rankFilter === 'all' || member.rank === rankFilter
      const matchesCategory = categoryFilter === 'all' || member.userCategory === categoryFilter
      const matchesDisposition = dispositionFilter === 'all' || member.disposition === dispositionFilter

      return matchesSearch && matchesRank && matchesCategory && matchesDisposition
    })
  }, [staff, searchTerm, rankFilter, categoryFilter, dispositionFilter])

  const openProfile = (staffMember: Staff) => {
    setSelectedStaff(staffMember)
    setIsProfileOpen(true)
  }

  const openEditForm = (staffMember: Staff) => {
    setEditingStaff(staffMember)
    setIsFormOpen(true)
  }

  const openAddForm = () => {
    setEditingStaff(null)
    setIsFormOpen(true)
  }

  const getDispositionBadge = (disposition: Staff['disposition']) => {
    const variants = {
      active: 'default',
      'on-leave': 'secondary',
      suspended: 'destructive',
      retired: 'outline',
      transferred: 'secondary',
    } as const
    return (
      <Badge variant={variants[disposition] || 'secondary'}>
        {disposition.replace('-', ' ').toUpperCase()}
      </Badge>
    )
  }

  const getPerformanceBadge = (rating: Staff['performanceRating']) => {
    const variants = {
      excellent: 'default',
      'very-good': 'default',
      good: 'secondary',
      fair: 'outline',
      poor: 'destructive',
    } as const
    return (
      <Badge variant={variants[rating] || 'secondary'}>
        {rating.replace('-', ' ').toUpperCase()}
      </Badge>
    )
  }

  return (
    <div className="space-y-6">
      {/* Filters and Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Staff Directory</CardTitle>
          <CardDescription>
            Complete nominal roll with staff biodata and service records
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by name, staff ID, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={rankFilter} onValueChange={setRankFilter}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Filter by rank" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Ranks</SelectItem>
                <SelectItem value="Comptroller General">Comptroller General</SelectItem>
                <SelectItem value="Deputy Comptroller General">Deputy Comptroller General</SelectItem>
                <SelectItem value="Assistant Comptroller General">Assistant Comptroller General</SelectItem>
                <SelectItem value="Comptroller">Comptroller</SelectItem>
                <SelectItem value="Deputy Comptroller">Deputy Comptroller</SelectItem>
                <SelectItem value="Assistant Comptroller">Assistant Comptroller</SelectItem>
                <SelectItem value="Chief Superintendent">Chief Superintendent</SelectItem>
                <SelectItem value="Superintendent">Superintendent</SelectItem>
                <SelectItem value="Assistant Superintendent">Assistant Superintendent</SelectItem>
                <SelectItem value="Chief Immigration Officer">Chief Immigration Officer</SelectItem>
                <SelectItem value="Principal Immigration Officer">Principal Immigration Officer</SelectItem>
                <SelectItem value="Senior Immigration Officer">Senior Immigration Officer</SelectItem>
                <SelectItem value="Immigration Officer I">Immigration Officer I</SelectItem>
                <SelectItem value="Immigration Officer II">Immigration Officer II</SelectItem>
                <SelectItem value="Immigration Inspector">Immigration Inspector</SelectItem>
                <SelectItem value="Immigration Assistant">Immigration Assistant</SelectItem>
              </SelectContent>
            </Select>

            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="headquarters">Headquarters</SelectItem>
                <SelectItem value="zone">Zone</SelectItem>
                <SelectItem value="command">Command</SelectItem>
              </SelectContent>
            </Select>

            <Select value={dispositionFilter} onValueChange={setDispositionFilter}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="on-leave">On Leave</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
                <SelectItem value="retired">Retired</SelectItem>
                <SelectItem value="transferred">Transferred</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button onClick={openAddForm}>
              <UserPlus className="h-4 w-4 mr-2" />
              Add Staff
            </Button>
            <Button variant="outline">
              <Upload className="h-4 w-4 mr-2" />
              Import
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Staff Table */}
      <Card>
        <CardHeader>
          <CardTitle>Staff Records ({filteredStaff.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Staff</TableHead>
                  <TableHead>Staff ID</TableHead>
                  <TableHead>Rank</TableHead>
                  <TableHead>Grade Level</TableHead>
                  <TableHead>Current Posting</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Disposition</TableHead>
                  <TableHead>Performance</TableHead>
                  <TableHead>Years of Service</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStaff.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={10} className="h-24 text-center text-gray-500">
                      No staff found matching your criteria.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredStaff.map((staffMember) => (
                    <TableRow key={staffMember.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={staffMember.profilePhoto || "/placeholder.svg"} />
                            <AvatarFallback>
                              {staffMember.firstName[0]}{staffMember.lastName[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm">
                              {staffMember.firstName} {staffMember.middleName} {staffMember.lastName}
                            </p>
                            <p className="text-xs text-gray-500">{staffMember.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {staffMember.staffId}
                        </code>
                      </TableCell>
                      <TableCell className="text-sm">{staffMember.rank}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{staffMember.gradeLevel}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <p className="font-medium">{staffMember.currentPosting.command}</p>
                          <p className="text-gray-500">{staffMember.currentPosting.department}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          {staffMember.userCategory.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {getDispositionBadge(staffMember.disposition)}
                      </TableCell>
                      <TableCell>
                        {getPerformanceBadge(staffMember.performanceRating)}
                      </TableCell>
                      <TableCell className="text-sm">{staffMember.yearsOfService} years</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => openProfile(staffMember)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => openEditForm(staffMember)}>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                              <Download className="h-4 w-4 mr-2" />
                              Export Record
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

      {/* Staff Profile Dialog */}
      <Dialog open={isProfileOpen} onOpenChange={setIsProfileOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Staff Profile</DialogTitle>
          </DialogHeader>
          {selectedStaff && <StaffProfile staff={selectedStaff} />}
        </DialogContent>
      </Dialog>

      {/* Staff Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingStaff ? 'Edit Staff' : 'Add New Staff'}</DialogTitle>
          </DialogHeader>
          <StaffForm
            staff={editingStaff}
            onSave={(staffData) => {
              if (editingStaff) {
                setStaff(prev => prev.map(s => s.id === editingStaff.id ? { ...s, ...staffData } : s))
              } else {
                const newStaff: Staff = {
                  id: `staff-${Date.now()}`,
                  createdAt: new Date().toISOString(),
                  updatedAt: new Date().toISOString(),
                  ...staffData
                }
                setStaff(prev => [...prev, newStaff])
              }
              setIsFormOpen(false)
              setEditingStaff(null)
            }}
            onCancel={() => {
              setIsFormOpen(false)
              setEditingStaff(null)
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
