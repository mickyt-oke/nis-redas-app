"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DialogFooter } from '@/components/ui/dialog'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Plus, Trash2 } from 'lucide-react'
import { PerformanceRecord } from '@/types/staff'

interface PerformanceFormProps {
  record?: PerformanceRecord | null
  onSave: (record: Omit<PerformanceRecord, 'id' | 'reviewDate' | 'status'>) => void
  onCancel: () => void
  isLoading?: boolean
}

export function PerformanceForm({ record, onSave, onCancel, isLoading }: PerformanceFormProps) {
  const [formData, setFormData] = useState<Omit<PerformanceRecord, 'id' | 'reviewDate' | 'status'>>({
    staffId: '',
    period: '',
    rating: 'good',
    objectives: [
      {
        objective: '',
        target: '',
        achievement: '',
        score: 0
      }
    ],
    strengths: [''],
    areasForImprovement: [''],
    trainingNeeds: [''],
    overallScore: 0,
    supervisorComments: '',
    staffComments: '',
    reviewerId: '',
    reviewerName: ''
  })

  useEffect(() => {
    if (record) {
      const { id, reviewDate, status, ...recordData } = record
      setFormData(recordData)
    }
  }, [record])

  useEffect(() => {
    // Calculate overall score based on objectives
    const totalScore = formData.objectives.reduce((sum, obj) => sum + obj.score, 0)
    const averageScore = formData.objectives.length > 0 ? Math.round(totalScore / formData.objectives.length) : 0
    setFormData(prev => ({ ...prev, overallScore: averageScore }))
  }, [formData.objectives])

  const addObjective = () => {
    setFormData(prev => ({
      ...prev,
      objectives: [...prev.objectives, { objective: '', target: '', achievement: '', score: 0 }]
    }))
  }

  const removeObjective = (index: number) => {
    setFormData(prev => ({
      ...prev,
      objectives: prev.objectives.filter((_, i) => i !== index)
    }))
  }

  const updateObjective = (index: number, field: keyof typeof formData.objectives[0], value: string | number) => {
    setFormData(prev => ({
      ...prev,
      objectives: prev.objectives.map((obj, i) => 
        i === index ? { ...obj, [field]: value } : obj
      )
    }))
  }

  const addArrayItem = (field: 'strengths' | 'areasForImprovement' | 'trainingNeeds') => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }))
  }

  const removeArrayItem = (field: 'strengths' | 'areasForImprovement' | 'trainingNeeds', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }))
  }

  const updateArrayItem = (field: 'strengths' | 'areasForImprovement' | 'trainingNeeds', index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Filter out empty strings from arrays
    const cleanedData = {
      ...formData,
      strengths: formData.strengths.filter(s => s.trim() !== ''),
      areasForImprovement: formData.areasForImprovement.filter(a => a.trim() !== ''),
      trainingNeeds: formData.trainingNeeds.filter(t => t.trim() !== '')
    }
    onSave(cleanedData)
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 80) return 'text-blue-600'
    if (score >= 70) return 'text-yellow-600'
    if (score >= 60) return 'text-orange-600'
    return 'text-red-600'
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle>Review Information</CardTitle>
          <CardDescription>Basic details about the performance review</CardDescription>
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
              <Label htmlFor="period">Review Period</Label>
              <Input
                id="period"
                value={formData.period}
                onChange={(e) => setFormData(prev => ({ ...prev, period: e.target.value }))}
                placeholder="2024 Annual Review"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reviewerId">Reviewer ID</Label>
              <Input
                id="reviewerId"
                value={formData.reviewerId}
                onChange={(e) => setFormData(prev => ({ ...prev, reviewerId: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reviewerName">Reviewer Name</Label>
              <Input
                id="reviewerName"
                value={formData.reviewerName}
                onChange={(e) => setFormData(prev => ({ ...prev, reviewerName: e.target.value }))}
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="rating">Overall Rating</Label>
            <Select value={formData.rating} onValueChange={(value) => setFormData(prev => ({ ...prev, rating: value as PerformanceRecord['rating'] }))}>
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
        </CardContent>
      </Card>

      {/* Objectives */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Objectives</CardTitle>
          <CardDescription>Set and evaluate specific performance objectives</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {formData.objectives.map((objective, index) => (
            <div key={index} className="p-4 border rounded-lg space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-medium">Objective {index + 1}</h4>
                {formData.objectives.length > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => removeObjective(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Objective</Label>
                  <Textarea
                    value={objective.objective}
                    onChange={(e) => updateObjective(index, 'objective', e.target.value)}
                    placeholder="Describe the objective"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Target</Label>
                  <Textarea
                    value={objective.target}
                    onChange={(e) => updateObjective(index, 'target', e.target.value)}
                    placeholder="Define the target/goal"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Achievement</Label>
                  <Textarea
                    value={objective.achievement}
                    onChange={(e) => updateObjective(index, 'achievement', e.target.value)}
                    placeholder="Describe what was achieved"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Score (0-100)</Label>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    value={objective.score}
                    onChange={(e) => updateObjective(index, 'score', parseInt(e.target.value) || 0)}
                    required
                  />
                </div>
              </div>
            </div>
          ))}
          <Button type="button" variant="outline" onClick={addObjective}>
            <Plus className="h-4 w-4 mr-2" />
            Add Objective
          </Button>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <span className="font-medium">Overall Score:</span>
            <Badge className={`text-lg ${getScoreColor(formData.overallScore)}`}>
              {formData.overallScore}%
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Strengths */}
      <Card>
        <CardHeader>
          <CardTitle>Strengths</CardTitle>
          <CardDescription>Identify key strengths and positive attributes</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {formData.strengths.map((strength, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Input
                value={strength}
                onChange={(e) => updateArrayItem('strengths', index, e.target.value)}
                placeholder="Enter a strength"
              />
              {formData.strengths.length > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => removeArrayItem('strengths', index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
          <Button type="button" variant="outline" onClick={() => addArrayItem('strengths')}>
            <Plus className="h-4 w-4 mr-2" />
            Add Strength
          </Button>
        </CardContent>
      </Card>

      {/* Areas for Improvement */}
      <Card>
        <CardHeader>
          <CardTitle>Areas for Improvement</CardTitle>
          <CardDescription>Identify areas that need development</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {formData.areasForImprovement.map((area, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Input
                value={area}
                onChange={(e) => updateArrayItem('areasForImprovement', index, e.target.value)}
                placeholder="Enter an area for improvement"
              />
              {formData.areasForImprovement.length > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => removeArrayItem('areasForImprovement', index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
          <Button type="button" variant="outline" onClick={() => addArrayItem('areasForImprovement')}>
            <Plus className="h-4 w-4 mr-2" />
            Add Area
          </Button>
        </CardContent>
      </Card>

      {/* Training Needs */}
      <Card>
        <CardHeader>
          <CardTitle>Training Needs</CardTitle>
          <CardDescription>Identify required training and development programs</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {formData.trainingNeeds.map((need, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Input
                value={need}
                onChange={(e) => updateArrayItem('trainingNeeds', index, e.target.value)}
                placeholder="Enter a training need"
              />
              {formData.trainingNeeds.length > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => removeArrayItem('trainingNeeds', index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
          <Button type="button" variant="outline" onClick={() => addArrayItem('trainingNeeds')}>
            <Plus className="h-4 w-4 mr-2" />
            Add Training Need
          </Button>
        </CardContent>
      </Card>

      {/* Comments */}
      <Card>
        <CardHeader>
          <CardTitle>Comments</CardTitle>
          <CardDescription>Additional feedback and comments</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="supervisorComments">Supervisor Comments</Label>
            <Textarea
              id="supervisorComments"
              value={formData.supervisorComments}
              onChange={(e) => setFormData(prev => ({ ...prev, supervisorComments: e.target.value }))}
              placeholder="Provide detailed feedback and comments"
              rows={4}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="staffComments">Staff Comments (Optional)</Label>
            <Textarea
              id="staffComments"
              value={formData.staffComments}
              onChange={(e) => setFormData(prev => ({ ...prev, staffComments: e.target.value }))}
              placeholder="Staff member's response or comments"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      <DialogFooter className="pt-4">
        <Button variant="outline" onClick={onCancel} type="button">
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : (record ? 'Update Review' : 'Save Review')}
        </Button>
      </DialogFooter>
    </form>
  )
}
