"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ArrowLeft, Send, Download, Edit } from 'lucide-react'

interface ReportPreviewProps {
  formData: Record<string, any>
  sections: Array<{
    id: string
    title: string
    description: string
    required: boolean
    completed: boolean
  }>
  onBack: () => void
  onSubmit: () => void
}

export function ReportPreview({ formData, sections, onBack, onSubmit }: ReportPreviewProps) {
  const formatSectionData = (sectionId: string, data: any) => {
    if (!data) return 'No data provided'

    switch (sectionId) {
      case 'basic-info':
        return (
          <div className="space-y-2">
            <p><strong>Title:</strong> {data.reportTitle || 'N/A'}</p>
            <p><strong>Period:</strong> {data.reportPeriod || 'N/A'}</p>
            <p><strong>Description:</strong> {data.reportDescription || 'N/A'}</p>
          </div>
        )
      
      case 'passport-data':
        return (
          <div className="space-y-2">
            <p><strong>Total Applications:</strong> {data.passportApplications || '0'}</p>
            <p><strong>Approved:</strong> {data.passportApproved || '0'}</p>
            <p><strong>Rejected:</strong> {data.passportRejected || '0'}</p>
            {data.passportNotes && <p><strong>Notes:</strong> {data.passportNotes}</p>}
          </div>
        )
      
      case 'visa-data':
        return (
          <div className="space-y-2">
            <p><strong>Total Applications:</strong> {data.visaApplications || '0'}</p>
            <p><strong>Approved:</strong> {data.visaApproved || '0'}</p>
            <p><strong>Rejected:</strong> {data.visaRejected || '0'}</p>
            <p><strong>Visa Types:</strong> {data.visaTypes || 'N/A'}</p>
          </div>
        )
      
      default:
        return (
          <div className="space-y-2">
            {data.sectionData && <p><strong>Data:</strong> {data.sectionData}</p>}
            {data.keyMetrics && <p><strong>Key Metrics:</strong> {data.keyMetrics}</p>}
          </div>
        )
    }
  }

  return (
    <div className="space-y-6 p-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Report Preview</h1>
            <p className="text-gray-600 mt-1">
              Review your report before submission
            </p>
          </div>
        </div>
        
        <div className="flex space-x-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </Button>
          <Button variant="outline" onClick={onBack}>
            <Edit className="h-4 w-4 mr-2" />
            Edit Report
          </Button>
          <Button onClick={onSubmit}>
            <Send className="h-4 w-4 mr-2" />
            Submit Report
          </Button>
        </div>
      </div>

      {/* Report Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Report Summary</CardTitle>
          <CardDescription>
            {formData['basic-info']?.reportTitle || 'Untitled Report'} - {formData['basic-info']?.reportPeriod || 'No period specified'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {sections.filter(s => formData[s.id]).length}
              </div>
              <div className="text-sm text-blue-600">Sections Completed</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {sections.filter(s => s.required && formData[s.id]).length}
              </div>
              <div className="text-sm text-green-600">Required Sections</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {new Date().toLocaleDateString()}
              </div>
              <div className="text-sm text-purple-600">Generated Date</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report Sections */}
      <div className="space-y-6">
        {sections.map((section, index) => {
          const sectionData = formData[section.id]
          if (!sectionData) return null

          return (
            <Card key={section.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{section.title}</span>
                    </CardTitle>
                    <CardDescription>{section.description}</CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    {section.required && (
                      <Badge variant="outline">Required</Badge>
                    )}
                    <Badge variant="default">Completed</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none">
                  {formatSectionData(section.id, sectionData)}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Footer Actions */}
      <Card>
        <CardContent className="py-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Report ready for submission. All required sections have been completed.
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={onBack}>
                Back to Edit
              </Button>
              <Button onClick={onSubmit} className="bg-green-600 hover:bg-green-700">
                <Send className="h-4 w-4 mr-2" />
                Submit Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
