"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Checkbox } from '@/components/ui/checkbox'
import { Save, Plus } from 'lucide-react'
import { ReportTemplate } from '@/lib/report-templates'

interface TemplateCreatorProps {
  isOpen: boolean
  onClose: () => void
  onSaveTemplate: (template: Omit<ReportTemplate, 'id' | 'createdAt'>) => void
  currentFormData?: Record<string, any>
}

export function TemplateCreator({ isOpen, onClose, onSaveTemplate, currentFormData }: TemplateCreatorProps) {
  const [templateData, setTemplateData] = useState({
    name: '',
    description: '',
    category: 'monthly' as ReportTemplate['category'],
    isDefault: false
  })

  const handleSave = () => {
    if (!templateData.name || !templateData.description) {
      alert('Please fill in all required fields')
      return
    }

    const newTemplate: Omit<ReportTemplate, 'id' | 'createdAt'> = {
      name: templateData.name,
      description: templateData.description,
      category: templateData.category,
      isDefault: templateData.isDefault,
      data: currentFormData || {}
    }

    onSaveTemplate(newTemplate)
    onClose()
    
    // Reset form
    setTemplateData({
      name: '',
      description: '',
      category: 'monthly',
      isDefault: false
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Template</DialogTitle>
          <DialogDescription>
            Save the current form data as a reusable template for future reports.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="templateName">Template Name *</Label>
            <Input
              id="templateName"
              value={templateData.name}
              onChange={(e) => setTemplateData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., Monthly Operations Report"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="templateDescription">Description *</Label>
            <Textarea
              id="templateDescription"
              value={templateData.description}
              onChange={(e) => setTemplateData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Brief description of when to use this template"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="templateCategory">Category</Label>
            <Select 
              value={templateData.category} 
              onValueChange={(value) => setTemplateData(prev => ({ ...prev, category: value as ReportTemplate['category'] }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="quarterly">Quarterly</SelectItem>
                <SelectItem value="annual">Annual</SelectItem>
                <SelectItem value="incident">Incident</SelectItem>
                <SelectItem value="performance">Performance</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="isDefault"
              checked={templateData.isDefault}
              onCheckedChange={(checked) => setTemplateData(prev => ({ ...prev, isDefault: checked as boolean }))}
            />
            <Label htmlFor="isDefault" className="text-sm">
              Set as default template for this category
            </Label>
          </div>

          {currentFormData && (
            <Card className="bg-gray-50">
              <CardContent className="py-3">
                <p className="text-sm text-gray-600">
                  This template will include data from {Object.keys(currentFormData).length} directorate(s):
                </p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {Object.keys(currentFormData).map(key => (
                    <span key={key} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {key.replace('-', ' ')}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Save className="h-4 w-4 mr-2" />
            Save Template
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
