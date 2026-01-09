"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DialogFooter } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Staff } from '@/types/staff'

interface StaffFormProps {
  staff?: Staff | null
  onSave: (staff: Omit<Staff, 'id' | 'createdAt' | 'updatedAt'>) => void
  onCancel: () => void
  isLoading?: boolean
}

export function StaffForm({ staff, onSave, onCancel, isLoading }: StaffFormProps) {
  const [formData, setFormData] = useState<Omit<Staff, 'id' | 'createdAt' | 'updatedAt'>>({
    staffId: '',
    firstName: '',
    lastName: '',
    middleName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: 'male',
    maritalStatus: 'single',
    nationality: 'Nigerian',
    stateOfOrigin: '',
    localGovernment: '',
    address: '',
    nextOfKin: {
      name: '',
      relationship: '',
      phone: '',
      address: ''
    },
    rank: '',
    gradeLevel: '',
    dateOfEnlistment: '',
    yearsOfService: 0,
    currentPosting: {
      command: '',
      zone: '',
      department: '',
      position: '',
      datePosted: ''
    },
    previousPostings: [],
    disposition: 'active',
    performanceRating: 'good',
    lastAppraisal: '',
    disciplinaryRecords: [],
    annualLeaveBalance: 21,
    sickLeaveBalance: 12,
    userCategory: 'command',
    status: 'active'
  })

  useEffect(() => {
    if (staff) {
      const { id, createdAt, updatedAt, ...staffData } = staff
      setFormData(staffData)
    }
  }, [staff])

  const handleChange = (field: string, value: any) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev],
          [child]: value
        }
      }))
    } else {
      setFormData(prev => ({ ...prev, [field]: value }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Tabs defaultValue="personal" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="personal">Personal</TabsTrigger>
          <TabsTrigger value="service">Service</TabsTrigger>
          <TabsTrigger value="posting">Posting</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="personal" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Basic personal details and contact information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="staffId">Staff ID</Label>
                  <Input
                    id="staffId"
                    value={formData.staffId}
                    onChange={(e) => handleChange('staffId', e.target.value)}
                    placeholder="NIS/2024/001"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={formData.firstName}
                    onChange={(e) => handleChange('firstName', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="middleName">Middle Name</Label>
                  <Input
                    id="middleName"
                    value={formData.middleName}
                    onChange={(e) => handleChange('middleName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => handleChange('lastName', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select value={formData.gender} onValueChange={(value) => handleChange('gender', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maritalStatus">Marital Status</Label>
                  <Select value={formData.maritalStatus} onValueChange={(value) => handleChange('maritalStatus', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">Single</SelectItem>
                      <SelectItem value="married">Married</SelectItem>
                      <SelectItem value="divorced">Divorced</SelectItem>
                      <SelectItem value="widowed">Widowed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stateOfOrigin">State of Origin</Label>
                  <Input
                    id="stateOfOrigin"
                    value={formData.stateOfOrigin}
                    onChange={(e) => handleChange('stateOfOrigin', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="localGovernment">Local Government</Label>
                  <Input
                    id="localGovernment"
                    value={formData.localGovernment}
                    onChange={(e) => handleChange('localGovernment', e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  required
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Next of Kin</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nextOfKinName">Name</Label>
                  <Input
                    id="nextOfKinName"
                    value={formData.nextOfKin.name}
                    onChange={(e) => handleChange('nextOfKin.name', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nextOfKinRelationship">Relationship</Label>
                  <Input
                    id="nextOfKinRelationship"
                    value={formData.nextOfKin.relationship}
                    onChange={(e) => handleChange('nextOfKin.relationship', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nextOfKinPhone">Phone</Label>
                  <Input
                    id="nextOfKinPhone"
                    value={formData.nextOfKin.phone}
                    onChange={(e) => handleChange('nextOfKin.phone', e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="nextOfKinAddress">Address</Label>
                <Textarea
                  id="nextOfKinAddress"
                  value={formData.nextOfKin.address}
                  onChange={(e) => handleChange('nextOfKin.address', e.target.value)}
                  required
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="service" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Service Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="rank">Rank</Label>
                  <Select value={formData.rank} onValueChange={(value) => handleChange('rank', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select rank" />
                    </SelectTrigger>
                    <SelectContent>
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
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gradeLevel">Grade Level</Label>
                  <Select value={formData.gradeLevel} onValueChange={(value) => handleChange('gradeLevel', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select grade level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="GL-17">GL-17</SelectItem>
                      <SelectItem value="GL-16">GL-16</SelectItem>
                      <SelectItem value="GL-15">GL-15</SelectItem>
                      <SelectItem value="GL-14">GL-14</SelectItem>
                      <SelectItem value="GL-13">GL-13</SelectItem>
                      <SelectItem value="GL-12">GL-12</SelectItem>
                      <SelectItem value="GL-11">GL-11</SelectItem>
                      <SelectItem value="GL-10">GL-10</SelectItem>
                      <SelectItem value="GL-09">GL-09</SelectItem>
                      <SelectItem value="GL-08">GL-08</SelectItem>
                      <SelectItem value="GL-07">GL-07</SelectItem>
                      <SelectItem value="GL-06">GL-06</SelectItem>
                      <SelectItem value="GL-05">GL-05</SelectItem>
                      <SelectItem value="GL-04">GL-04</SelectItem>
                      <SelectItem value="GL-03">GL-03</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfEnlistment">Date of Enlistment</Label>
                  <Input
                    id="dateOfEnlistment"
                    type="date"
                    value={formData.dateOfEnlistment}
                    onChange={(e) => handleChange('dateOfEnlistment', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="yearsOfService">Years of Service</Label>
                  <Input
                    id="yearsOfService"
                    type="number"
                    value={formData.yearsOfService}
                    onChange={(e) => handleChange('yearsOfService', parseInt(e.target.value))}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="userCategory">User Category</Label>
                  <Select value={formData.userCategory} onValueChange={(value) => handleChange('userCategory', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="headquarters">Headquarters</SelectItem>
                      <SelectItem value="zone">Zone</SelectItem>
                      <SelectItem value="command">Command</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="disposition">Disposition</Label>
                  <Select value={formData.disposition} onValueChange={(value) => handleChange('disposition', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="on-leave">On Leave</SelectItem>
                      <SelectItem value="suspended">Suspended</SelectItem>
                      <SelectItem value="retired">Retired</SelectItem>
                      <SelectItem value="transferred">Transferred</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="posting" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Current Posting</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="command">Command</Label>
                  <Input
                    id="command"
                    value={formData.currentPosting.command}
                    onChange={(e) => handleChange('currentPosting.command', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="zone">Zone</Label>
                  <Input
                    id="zone"
                    value={formData.currentPosting.zone}
                    onChange={(e) => handleChange('currentPosting.zone', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Input
                    id="department"
                    value={formData.currentPosting.department}
                    onChange={(e) => handleChange('currentPosting.department', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="position">Position</Label>
                  <Input
                    id="position"
                    value={formData.currentPosting.position}
                    onChange={(e) => handleChange('currentPosting.position', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="datePosted">Date Posted</Label>
                  <Input
                    id="datePosted"
                    type="date"
                    value={formData.currentPosting.datePosted}
                    onChange={(e) => handleChange('currentPosting.datePosted', e.target.value)}
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance & Leave</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="performanceRating">Performance Rating</Label>
                  <Select value={formData.performanceRating} onValueChange={(value) => handleChange('performanceRating', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="excellent">Excellent</SelectItem>
                      <SelectItem value="very-good">Very Good</SelectItem>
                      <SelectItem value="good">Good</SelectItem>
                      <SelectItem value="fair">Fair</SelectItem>
                      <SelectItem value="poor">Poor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastAppraisal">Last Appraisal Date</Label>
                  <Input
                    id="lastAppraisal"
                    type="date"
                    value={formData.lastAppraisal}
                    onChange={(e) => handleChange('lastAppraisal', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="annualLeaveBalance">Annual Leave Balance</Label>
                  <Input
                    id="annualLeaveBalance"
                    type="number"
                    value={formData.annualLeaveBalance}
                    onChange={(e) => handleChange('annualLeaveBalance', parseInt(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sickLeaveBalance">Sick Leave Balance</Label>
                  <Input
                    id="sickLeaveBalance"
                    type="number"
                    value={formData.sickLeaveBalance}
                    onChange={(e) => handleChange('sickLeaveBalance', parseInt(e.target.value))}
                  />
                </div>
                {formData.gender === 'female' && (
                  <div className="space-y-2">
                    <Label htmlFor="maternityLeaveBalance">Maternity Leave Balance</Label>
                    <Input
                      id="maternityLeaveBalance"
                      type="number"
                      value={formData.maternityLeaveBalance || 90}
                      onChange={(e) => handleChange('maternityLeaveBalance', parseInt(e.target.value))}
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <DialogFooter className="pt-4">
        <Button variant="outline" onClick={onCancel} type="button">
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (staff ? 'Saving...' : 'Adding...') : (staff ? 'Save Changes' : 'Add Staff')}
        </Button>
      </DialogFooter>
    </form>
  )
}
