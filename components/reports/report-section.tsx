"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DatePicker } from '@/components/ui/date-picker'
import { CheckCircle } from 'lucide-react'

interface ReportSectionProps {
  section: {
    id: string
    title: string
    description: string
    required: boolean
    completed: boolean
  }
  data?: any
  onComplete: (data: any) => void
  isActive: boolean
}

export function ReportSection({ section, data, onComplete, isActive }: ReportSectionProps) {
  const [formData, setFormData] = useState(data || {})
  const [isCompleted, setIsCompleted] = useState(false)

  useEffect(() => {
    if (data) {
      setFormData(data)
      setIsCompleted(true)
    }
  }, [data])

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleComplete = () => {
    onComplete(formData)
    setIsCompleted(true)
  }

  const renderSectionContent = () => {
    switch (section.id) {
      case 'basic-info':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="reportTitle">Report Title</Label>
                <Input
                  id="reportTitle"
                  value={formData.reportTitle || ''}
                  onChange={(e) => handleInputChange('reportTitle', e.target.value)}
                  placeholder="Enter report title"
                />
              </div>
              <div>
                <Label htmlFor="reportPeriod">Reporting Period</Label>
                <Select 
                  value={formData.reportPeriod || ''} 
                  onValueChange={(value) => handleInputChange('reportPeriod', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select period" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="reportDescription">Report Description</Label>
              <Textarea
                id="reportDescription"
                value={formData.reportDescription || ''}
                onChange={(e) => handleInputChange('reportDescription', e.target.value)}
                placeholder="Provide a brief description of this report"
                rows={3}
              />
            </div>
          </div>
        )

      case 'passport-data':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="passportApplications">Total Applications</Label>
                <Input
                  id="passportApplications"
                  type="number"
                  value={formData.passportApplications || ''}
                  onChange={(e) => handleInputChange('passportApplications', e.target.value)}
                  placeholder="0"
                />
              </div>
              <div>
                <Label htmlFor="passportApproved">Approved</Label>
                <Input
                  id="passportApproved"
                  type="number"
                  value={formData.passportApproved || ''}
                  onChange={(e) => handleInputChange('passportApproved', e.target.value)}
                  placeholder="0"
                />
              </div>
              <div>
                <Label htmlFor="passportRejected">Rejected</Label>
                <Input
                  id="passportRejected"
                  type="number"
                  value={formData.passportRejected || ''}
                  onChange={(e) => handleInputChange('passportRejected', e.target.value)}
                  placeholder="0"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="passportNotes">Additional Notes</Label>
              <Textarea
                id="passportNotes"
                value={formData.passportNotes || ''}
                onChange={(e) => handleInputChange('passportNotes', e.target.value)}
                placeholder="Any additional notes about passport processing"
                rows={3}
              />
            </div>
          </div>
        )

      case 'visa-data':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="visaApplications">Total Applications</Label>
                <Input
                  id="visaApplications"
                  type="number"
                  value={formData.visaApplications || ''}
                  onChange={(e) => handleInputChange('visaApplications', e.target.value)}
                  placeholder="0"
                />
              </div>
              <div>
                <Label htmlFor="visaApproved">Approved</Label>
                <Input
                  id="visaApproved"
                  type="number"
                  value={formData.visaApproved || ''}
                  onChange={(e) => handleInputChange('visaApproved', e.target.value)}
                  placeholder="0"
                />
              </div>
              <div>
                <Label htmlFor="visaRejected">Rejected</Label>
                <Input
                  id="visaRejected"
                  type="number"
                  value={formData.visaRejected || ''}
                  onChange={(e) => handleInputChange('visaRejected', e.target.value)}
                  placeholder="0"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="visaTypes">Visa Types Processed</Label>
              <Select 
                value={formData.visaTypes || ''} 
                onValueChange={(value) => handleInputChange('visaTypes', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select visa types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tourist">Tourist Visa</SelectItem>
                  <SelectItem value="business">Business Visa</SelectItem>
                  <SelectItem value="student">Student Visa</SelectItem>
                  <SelectItem value="work">Work Visa</SelectItem>
                  <SelectItem value="transit">Transit Visa</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )

      default:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor={`${section.id}-data`}>Section Data</Label>
              <Textarea
                id={`${section.id}-data`}
                value={formData.sectionData || ''}
                onChange={(e) => handleInputChange('sectionData', e.target.value)}
                placeholder={`Enter data for ${section.title}`}
                rows={4}
              />
            </div>
            <div>
              <Label htmlFor={`${section.id}-metrics`}>Key Metrics</Label>
              <Input
                id={`${section.id}-metrics`}
                value={formData.keyMetrics || ''}
                onChange={(e) => handleInputChange('keyMetrics', e.target.value)}
                placeholder="Enter key metrics or numbers"
              />
            </div>
          </div>
        )
    }
  }

  return (
    <div className="space-y-6">
      {renderSectionContent()}
      
      <div className="flex items-center justify-between pt-4 border-t">
        <div className="text-sm text-gray-600">
          {section.required ? 'This section is required' : 'This section is optional'}
        </div>
        
        <Button 
          onClick={handleComplete}
          disabled={isCompleted}
          className={isCompleted ? 'bg-green-600 hover:bg-green-700' : ''}
        >
          {isCompleted ? (
            <>
              <CheckCircle className="h-4 w-4 mr-2" />
              Completed
            </>
          ) : (
            'Mark Complete'
          )}
        </Button>
      </div>
    </div>
  )
}
