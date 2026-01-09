"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { FileText, Calendar, AlertTriangle, BarChart3, Users, Eye, Download } from 'lucide-react'
import { ReportTemplate, reportTemplates, getTemplatesByCategory } from '@/lib/report-templates'

interface TemplateSelectorProps {
  isOpen: boolean
  onClose: () => void
  onSelectTemplate: (template: ReportTemplate) => void
}

export function TemplateSelector({ isOpen, onClose, onSelectTemplate }: TemplateSelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [previewTemplate, setPreviewTemplate] = useState<ReportTemplate | null>(null)

  const getCategoryIcon = (category: ReportTemplate['category']) => {
    switch (category) {
      case 'monthly':
        return <Calendar className="h-4 w-4" />
      case 'quarterly':
        return <BarChart3 className="h-4 w-4" />
      case 'annual':
        return <FileText className="h-4 w-4" />
      case 'incident':
        return <AlertTriangle className="h-4 w-4" />
      case 'performance':
        return <Users className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const getCategoryColor = (category: ReportTemplate['category']) => {
    switch (category) {
      case 'monthly':
        return 'bg-blue-100 text-blue-800'
      case 'quarterly':
        return 'bg-green-100 text-green-800'
      case 'annual':
        return 'bg-purple-100 text-purple-800'
      case 'incident':
        return 'bg-red-100 text-red-800'
      case 'performance':
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredTemplates = selectedCategory === 'all' 
    ? reportTemplates 
    : getTemplatesByCategory(selectedCategory as ReportTemplate['category'])

  const handleSelectTemplate = (template: ReportTemplate) => {
    onSelectTemplate(template)
    onClose()
  }

  const getDirectorateCount = (template: ReportTemplate) => {
    return Object.keys(template.data).length
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>Select Report Template</DialogTitle>
            <DialogDescription>
              Choose from pre-configured templates to quickly generate reports with standard data structures.
            </DialogDescription>
          </DialogHeader>

          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Category Filter */}
            <div className="mb-6">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-64">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="monthly">Monthly Reports</SelectItem>
                  <SelectItem value="quarterly">Quarterly Reports</SelectItem>
                  <SelectItem value="annual">Annual Reports</SelectItem>
                  <SelectItem value="incident">Incident Reports</SelectItem>
                  <SelectItem value="performance">Performance Reports</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Templates Grid */}
            <div className="flex-1 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredTemplates.map((template) => (
                  <Card key={template.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2">
                          {getCategoryIcon(template.category)}
                          <CardTitle className="text-lg">{template.name}</CardTitle>
                        </div>
                        <div className="flex items-center space-x-2">
                          {template.isDefault && (
                            <Badge variant="default" className="text-xs">
                              Default
                            </Badge>
                          )}
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${getCategoryColor(template.category)}`}
                          >
                            {template.category}
                          </Badge>
                        </div>
                      </div>
                      <CardDescription className="text-sm">
                        {template.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <span>{getDirectorateCount(template)} directorates included</span>
                          <span>Created: {template.createdAt}</span>
                        </div>
                        
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setPreviewTemplate(template)}
                            className="flex-1"
                          >
                            <Eye className="h-4 w-4 mr-2" />
                            Preview
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleSelectTemplate(template)}
                            className="flex-1"
                          >
                            <Download className="h-4 w-4 mr-2" />
                            Use Template
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredTemplates.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No templates found</h3>
                  <p className="text-gray-500">
                    No templates match the selected category. Try selecting a different category.
                  </p>
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Template Preview Dialog */}
      {previewTemplate && (
        <Dialog open={!!previewTemplate} onOpenChange={() => setPreviewTemplate(null)}>
          <DialogContent className="max-w-3xl h-[80vh] flex flex-col">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2">
                {getCategoryIcon(previewTemplate.category)}
                <span>{previewTemplate.name}</span>
              </DialogTitle>
              <DialogDescription>
                {previewTemplate.description}
              </DialogDescription>
            </DialogHeader>

            <div className="flex-1 overflow-y-auto">
              <div className="space-y-4">
                {Object.entries(previewTemplate.data).map(([directorateId, data]) => (
                  <Card key={directorateId}>
                    <CardHeader>
                      <CardTitle className="text-base capitalize">
                        {directorateId.replace('-', ' ')} Directorate
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        {Object.entries(data as Record<string, string>).map(([key, value]) => (
                          <div key={key} className="space-y-1">
                            <label className="font-medium text-gray-600 capitalize">
                              {key.replace(/([A-Z])/g, ' $1').trim()}:
                            </label>
                            <p className="text-gray-900">
                              {key === 'notes' ? (
                                <span className="italic">{value}</span>
                              ) : (
                                value
                              )}
                            </p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t">
              <Button variant="outline" onClick={() => setPreviewTemplate(null)}>
                Close Preview
              </Button>
              <Button onClick={() => handleSelectTemplate(previewTemplate)}>
                <Download className="h-4 w-4 mr-2" />
                Use This Template
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}
