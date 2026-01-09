"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DialogFooter } from '@/components/ui/dialog'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, Upload, X } from 'lucide-react'
import { LeaveApplication } from '@/types/staff'

interface LeaveApplicationFormProps {
  application?: LeaveApplication | null
  onSave: (application: Omit<LeaveApplication, 'id' | 'submittedAt' | 'status' | 'approvalWorkflow' | 'attachments'>) => void
  onCancel: () => void
  isLoading?: boolean
}

export function LeaveApplicationForm({ application, onSave, onCancel, isLoading }: LeaveApplicationFormProps) {
  const [formData, setFormData] = useState({
    staffId: '',
    staffName: '',
    leaveType: 'annual' as LeaveApplication['leaveType'],
    startDate: '',
    endDate: '',
    duration: 0,
    reason: '',
    reliefOfficer: '',
    contactAddress: '',
    contactPhone: ''
  })

  useEffect(() => {
    if (application) {
      setFormData({
        staffId: application.staffId,
        staffName: application.staffName,
        leaveType: application.leaveType,
        startDate: application.startDate,
        endDate: application.endDate,
        duration: application.duration,
        reason: application.reason,
        reliefOfficer: application.reliefOfficer || '',
        contactAddress: application.contactAddress,
        contactPhone: application.contactPhone
      })
    }
  }, [application])

  const calculateDuration = (start: string, end: string) => {
    if (start && end) {
      const startDate = new Date(start)
      const endDate = new Date(end)
      const diffTime = Math.abs(endDate.getTime() - startDate.getTime())
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
      return diffDays
    }
    return 0
  }

  const handleDateChange = (field: 'startDate' | 'endDate', value: string) => {
    const newFormData = { ...formData, [field]: value }
    
    if (field === 'startDate' && newFormData.endDate) {
      newFormData.duration = calculateDuration(value, newFormData.endDate)
    } else if (field === 'endDate' && newFormData.startDate) {
      newFormData.duration = calculateDuration(newFormData.startDate, value)
    }
    
    setFormData(newFormData)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Leave Application Details</CardTitle>
          <CardDescription>Fill in the required information for your leave application</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="staffId">Staff ID</Label>
              <Input
                id="staffId"
                value={formData.staffId}
                onChange={(e) => setFormData(prev => ({ ...prev, staffId: e.target.value }))}
                placeholder="NIS/2024/001"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="staffName">Staff Name</Label>
              <Input
                id="staffName"
                value={formData.staffName}
                onChange={(e) => setFormData(prev => ({ ...prev, staffName: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="leaveType">Leave Type</Label>
              <Select value={formData.leaveType} onValueChange={(value) => setFormData(prev => ({ ...prev, leaveType: value as LeaveApplication['leaveType'] }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="annual">Annual Leave</SelectItem>
                  <SelectItem value="sick">Sick Leave</SelectItem>
                  <SelectItem value="maternity">Maternity Leave</SelectItem>
                  <SelectItem value="paternity">Paternity Leave</SelectItem>
                  <SelectItem value="compassionate">Compassionate Leave</SelectItem>
                  <SelectItem value="study">Study Leave</SelectItem>
                  <SelectItem value="special">Special Leave</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reliefOfficer">Relief Officer (Optional)</Label>
              <Input
                id="reliefOfficer"
                value={formData.reliefOfficer}
                onChange={(e) => setFormData(prev => ({ ...prev, reliefOfficer: e.target.value }))}
                placeholder="Name of relief officer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => handleDateChange('startDate', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">End Date</Label>
              <Input
                id="endDate"
                type="date"
                value={formData.endDate}
                onChange={(e) => handleDateChange('endDate', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (Days)</Label>
              <Input
                id="duration"
                type="number"
                value={formData.duration}
                readOnly
                className="bg-gray-50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason">Reason for Leave</Label>
            <Textarea
              id="reason"
              value={formData.reason}
              onChange={(e) => setFormData(prev => ({ ...prev, reason: e.target.value }))}
              placeholder="Please provide a detailed reason for your leave application"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="contactAddress">Contact Address During Leave</Label>
              <Textarea
                id="contactAddress"
                value={formData.contactAddress}
                onChange={(e) => setFormData(prev => ({ ...prev, contactAddress: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contactPhone">Contact Phone</Label>
              <Input
                id="contactPhone"
                value={formData.contactPhone}
                onChange={(e) => setFormData(prev => ({ ...prev, contactPhone: e.target.value }))}
                placeholder="+234-xxx-xxx-xxxx"
                required
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Supporting Documents</CardTitle>
          <CardDescription>Upload any supporting documents (medical certificates, etc.)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-sm text-gray-600 mb-2">
              Drag and drop files here, or click to select files
            </p>
            <Button type="button" variant="outline" size="sm">
              Choose Files
            </Button>
          </div>
        </CardContent>
      </Card>

      <DialogFooter className="pt-4">
        <Button variant="outline" onClick={onCancel} type="button">
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Submitting...' : (application ? 'Update Application' : 'Submit Application')}
        </Button>
      </DialogFooter>
    </form>
  )
}
