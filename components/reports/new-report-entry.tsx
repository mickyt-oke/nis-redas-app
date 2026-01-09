"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { ChevronDown, ChevronRight, Save, Eye, Send, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { ReportSection } from './report-section'
import { ReportPreview } from './report-preview'

const reportSections = [
  {
    id: 'basic-info',
    title: 'Basic Information',
    description: 'Report title, date, and general information',
    required: true,
    completed: false
  },
  {
    id: 'passport-data',
    title: 'Passport Processing Data',
    description: 'Statistics and metrics for passport applications',
    required: true,
    completed: false
  },
  {
    id: 'visa-data',
    title: 'Visa Processing Data',
    description: 'Statistics and metrics for visa applications',
    required: true,
    completed: false
  },
  {
    id: 'staff-performance',
    title: 'Staff Performance',
    description: 'Individual and team performance metrics',
    required: false,
    completed: false
  },
  {
    id: 'operational-metrics',
    title: 'Operational Metrics',
    description: 'Processing times, efficiency, and capacity metrics',
    required: true,
    completed: false
  },
  {
    id: 'financial-summary',
    title: 'Financial Summary',
    description: 'Revenue, costs, and financial performance',
    required: false,
    completed: false
  },
  {
    id: 'compliance-audit',
    title: 'Compliance & Audit',
    description: 'Regulatory compliance and audit findings',
    required: true,
    completed: false
  },
  {
    id: 'system-performance',
    title: 'System Performance',
    description: 'IT infrastructure and system performance metrics',
    required: false,
    completed: false
  },
  {
    id: 'customer-feedback',
    title: 'Customer Feedback',
    description: 'Customer satisfaction and feedback analysis',
    required: false,
    completed: false
  },
  {
    id: 'recommendations',
    title: 'Recommendations',
    description: 'Strategic recommendations and action items',
    required: true,
    completed: false
  }
]

export function NewReportEntry() {
  const [currentStep, setCurrentStep] = useState(0)
  const [openSections, setOpenSections] = useState<string[]>(['basic-info'])
  const [completedSections, setCompletedSections] = useState<string[]>([])
  const [showPreview, setShowPreview] = useState(false)
  const [formData, setFormData] = useState<Record<string, any>>({})

  const totalSections = reportSections.length
  const completedCount = completedSections.length
  const progressPercentage = (completedCount / totalSections) * 100

  const toggleSection = (sectionId: string) => {
    setOpenSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    )
  }

  const markSectionComplete = (sectionId: string, data: any) => {
    setCompletedSections(prev => 
      prev.includes(sectionId) ? prev : [...prev, sectionId]
    )
    setFormData(prev => ({ ...prev, [sectionId]: data }))
  }

  const handleNext = () => {
    if (currentStep < totalSections - 1) {
      setCurrentStep(currentStep + 1)
      const nextSection = reportSections[currentStep + 1]
      if (!openSections.includes(nextSection.id)) {
        setOpenSections(prev => [...prev, nextSection.id])
      }
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const canProceed = () => {
    const requiredSections = reportSections.filter(section => section.required)
    return requiredSections.every(section => completedSections.includes(section.id))
  }

  if (showPreview) {
    return (
      <ReportPreview 
        formData={formData}
        sections={reportSections}
        onBack={() => setShowPreview(false)}
        onSubmit={() => {
          // Handle submission
          console.log('Submitting report:', formData)
        }}
      />
    )
  }

  return (
    <div className="space-y-6 p-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard/admin/reports">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">New Report Entry</h1>
            <p className="text-gray-600 mt-1">
              Complete all required sections to generate your report
            </p>
          </div>
        </div>
        
        <div className="flex space-x-3">
          <Button variant="outline">
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Button 
            variant="outline" 
            onClick={() => setShowPreview(true)}
            disabled={!canProceed()}
          >
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Report Progress</CardTitle>
            <Badge variant={canProceed() ? 'default' : 'secondary'}>
              {completedCount} of {totalSections} sections completed
            </Badge>
          </div>
          <CardDescription>
            Complete all required sections to submit your report
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{Math.round(progressPercentage)}%</span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Report Sections */}
      <div className="space-y-4">
        {reportSections.map((section, index) => (
          <Card key={section.id} className={`transition-all ${
            currentStep === index ? 'ring-2 ring-green-500' : ''
          }`}>
            <Collapsible 
              open={openSections.includes(section.id)}
              onOpenChange={() => toggleSection(section.id)}
            >
              <CollapsibleTrigger asChild>
                <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        {openSections.includes(section.id) ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                        <span className="text-sm font-medium text-gray-500">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      
                      <div>
                        <CardTitle className="text-lg">{section.title}</CardTitle>
                        <CardDescription>{section.description}</CardDescription>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {section.required && (
                        <Badge variant="outline" className="text-xs">
                          Required
                        </Badge>
                      )}
                      {completedSections.includes(section.id) && (
                        <Badge variant="default" className="text-xs">
                          Completed
                        </Badge>
                      )}
                      {currentStep === index && (
                        <Badge variant="secondary" className="text-xs">
                          Current
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
              </CollapsibleTrigger>
              
              <CollapsibleContent>
                <CardContent className="pt-0">
                  <ReportSection
                    section={section}
                    data={formData[section.id]}
                    onComplete={(data) => markSectionComplete(section.id, data)}
                    isActive={currentStep === index}
                  />
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>
        ))}
      </div>

      {/* Navigation */}
      <Card>
        <CardContent className="py-4">
          <div className="flex items-center justify-between">
            <Button 
              variant="outline" 
              onClick={handlePrevious}
              disabled={currentStep === 0}
            >
              Previous Section
            </Button>
            
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span>Section {currentStep + 1} of {totalSections}</span>
            </div>
            
            <div className="flex space-x-2">
              {currentStep < totalSections - 1 ? (
                <Button onClick={handleNext}>
                  Next Section
                </Button>
              ) : (
                <Button 
                  onClick={() => setShowPreview(true)}
                  disabled={!canProceed()}
                >
                  <Send className="h-4 w-4 mr-2" />
                  Submit Report
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
