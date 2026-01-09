"use client"

import { useState, useCallback } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ArrowLeft, Save, Send, FileText, Sparkles, Plus } from 'lucide-react'
import Link from 'next/link'

// Import directorate-specific forms
import { VisaReportForm } from './directorate-forms/visa-form'
import { PassportReportForm } from './directorate-forms/passport-form'
import { BorderManagementReportForm } from './directorate-forms/border-management-form'
import { MigrationReportForm } from './directorate-forms/migration-form'
import { InvestigationReportForm } from './directorate-forms/investigation-form'
import { IctReportForm } from './directorate-forms/ict-form'
import { WorksReportForm } from './directorate-forms/works-form'
import { HumanResourcesReportForm } from './directorate-forms/human-resources-form'
import { FinanceReportForm } from './directorate-forms/finance-form'
import { PrsReportForm } from './directorate-forms/prs-form'

// Import template components
import { TemplateSelector } from './template-selector'
import { ReportTemplate } from '@/lib/report-templates'
import { TemplateCreator } from './template-creator'

export function UserReportEntry() {
  const [activeTab, setActiveTab] = useState('visas')
  const [formData, setFormData] = useState<Record<string, any>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showTemplateSelector, setShowTemplateSelector] = useState(false)
  const [currentTemplate, setCurrentTemplate] = useState<ReportTemplate | null>(null)
  const [showTemplateCreator, setShowTemplateCreator] = useState(false)

  // Use useCallback to prevent unnecessary re-renders
  const handleFormChange = useCallback((directorateId: string, data: any) => {
    setFormData(prev => ({
      ...prev,
      [directorateId]: data
    }))
  }, [])

  const handleSubmit = async () => {
    setIsSubmitting(true)
    console.log('Submitting user report:', formData)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    alert('Report submitted successfully!')
    // Optionally redirect or clear form
  }

  const handleTemplateSelect = (template: ReportTemplate) => {
    setFormData(template.data)
    setCurrentTemplate(template)
    // Show a success message or notification
    console.log('Template applied:', template.name)
  }

  const handleClearTemplate = () => {
    setFormData({})
    setCurrentTemplate(null)
  }

  const handleSaveAsTemplate = (template: Omit<ReportTemplate, 'id' | 'createdAt'>) => {
    // In a real app, this would save to a database
    console.log('Saving new template:', template)
    alert('Template saved successfully!')
  }

  const directorates = [
    { id: 'visas', title: 'Visas', component: VisaReportForm },
    { id: 'passports', title: 'Passports', component: PassportReportForm },
    { id: 'border-management', title: 'Border Management', component: BorderManagementReportForm },
    { id: 'migration', title: 'Migration', component: MigrationReportForm },
    { id: 'investigation', title: 'Investigation', component: InvestigationReportForm },
    { id: 'ict', title: 'ICT', component: IctReportForm },
    { id: 'works', title: 'Works', component: WorksReportForm },
    { id: 'human-resources', title: 'Human Resources', component: HumanResourcesReportForm },
    { id: 'finance', title: 'Finance', component: FinanceReportForm },
    { id: 'prs', title: 'PRS', component: PrsReportForm },
  ]

  return (
    <div className="space-y-6 p-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard/user">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">New Directorate Report</h1>
            <p className="text-gray-600 mt-1">
              Enter data for your directorate's report sections.
            </p>
            {currentTemplate && (
              <div className="flex items-center space-x-2 mt-2">
                <span className="text-sm text-green-600">Using template:</span>
                <span className="text-sm font-medium text-green-700">{currentTemplate.name}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearTemplate}
                  className="text-xs text-red-600 hover:text-red-700"
                >
                  Clear Template
                </Button>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex space-x-3">
          <Button 
            variant="outline" 
            onClick={() => setShowTemplateSelector(true)}
            className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200 hover:from-purple-100 hover:to-blue-100"
          >
            <Sparkles className="h-4 w-4 mr-2 text-purple-600" />
            Use Template
          </Button>
          <Button 
            variant="outline" 
            onClick={() => setShowTemplateCreator(true)}
            disabled={Object.keys(formData).length === 0}
          >
            <Plus className="h-4 w-4 mr-2" />
            Save as Template
          </Button>
          <Button variant="outline">
            <Save className="h-4 w-4 mr-2" />
            Save Draft
          </Button>
          <Button onClick={handleSubmit} disabled={isSubmitting}>
            <Send className="h-4 w-4 mr-2" />
            {isSubmitting ? 'Submitting...' : 'Submit Report'}
          </Button>
        </div>
      </div>

      {/* Template Info Banner */}
      {currentTemplate && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FileText className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-medium text-green-800">Template Applied: {currentTemplate.name}</p>
                  <p className="text-sm text-green-600">{currentTemplate.description}</p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleClearTemplate}
                className="border-green-300 text-green-700 hover:bg-green-100"
              >
                Clear & Start Fresh
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Report Tabs */}
      <Card>
        <CardContent className="p-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-5 md:grid-cols-10 h-auto rounded-none border-b bg-muted p-0 text-muted-foreground">
              {directorates.map(dir => {
                const hasData = formData[dir.id] && Object.values(formData[dir.id]).some(value => value !== '')
                return (
                  <TabsTrigger
                    key={dir.id}
                    value={dir.id}
                    className={`py-3 px-4 text-sm font-medium data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm rounded-none relative ${
                      hasData ? 'after:absolute after:top-1 after:right-1 after:w-2 after:h-2 after:bg-green-500 after:rounded-full' : ''
                    }`}
                  >
                    {dir.title}
                  </TabsTrigger>
                )
              })}
            </TabsList>
            
            {directorates.map(dir => (
              <TabsContent key={dir.id} value={dir.id} className="p-6">
                <Card>
                  <CardHeader>
                    <CardTitle>{dir.title} Report Data</CardTitle>
                    <CardDescription>
                      Enter the relevant data for the {dir.title} directorate.
                      {formData[dir.id] && Object.values(formData[dir.id]).some(value => value !== '') && (
                        <span className="text-green-600 ml-2">✓ Data entered</span>
                      )}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <dir.component
                      data={formData[dir.id]}
                      onDataChange={(data: any) => handleFormChange(dir.id, data)}
                    />
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* Template Selector Dialog */}
      <TemplateSelector
        isOpen={showTemplateSelector}
        onClose={() => setShowTemplateSelector(false)}
        onSelectTemplate={handleTemplateSelect}
      />

      {/* Template Creator Dialog */}
      <TemplateCreator
        isOpen={showTemplateCreator}
        onClose={() => setShowTemplateCreator(false)}
        onSaveTemplate={handleSaveAsTemplate}
        currentFormData={formData}
      />
    </div>
  )
}
