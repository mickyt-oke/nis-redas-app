"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Calendar, Clock, CheckCircle, XCircle, AlertTriangle, User, FileText, ArrowRight } from 'lucide-react'
import { WorkflowItem, AdminRole } from '@/types/staff'

interface WorkflowDetailsProps {
  workflow: WorkflowItem
  userRole: AdminRole
  onApprove?: (id: string, comments: string) => void
  onReject?: (id: string, comments: string) => void
}

export function WorkflowDetails({ workflow, userRole, onApprove, onReject }: WorkflowDetailsProps) {
  const [comments, setComments] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleApprove = async () => {
    if (!onApprove) return
    setIsProcessing(true)
    await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
    onApprove(workflow.id, comments)
    setIsProcessing(false)
  }

  const handleReject = async () => {
    if (!onReject) return
    setIsProcessing(true)
    await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
    onReject(workflow.id, comments)
    setIsProcessing(false)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4 text-yellow-600" />
      case 'in-progress': return <AlertTriangle className="h-4 w-4 text-blue-600" />
      case 'approved': return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'rejected': return <XCircle className="h-4 w-4 text-red-600" />
      default: return <AlertTriangle className="h-4 w-4 text-gray-600" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'text-red-600 bg-red-100'
      case 'high': return 'text-orange-600 bg-orange-100'
      case 'medium': return 'text-blue-600 bg-blue-100'
      case 'low': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'leave-application': return 'text-blue-600 bg-blue-100'
      case 'performance-review': return 'text-green-600 bg-green-100'
      case 'posting-request': return 'text-purple-600 bg-purple-100'
      case 'disciplinary-action': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const progressPercentage = (workflow.currentLevel / workflow.totalLevels) * 100

  // Mock workflow steps - in real app, this would come from the workflow definition
  const workflowSteps = [
    { level: 1, role: 'Supervisor', status: workflow.currentLevel > 1 ? 'completed' : workflow.currentLevel === 1 ? 'current' : 'pending' },
    { level: 2, role: 'Vetting Admin', status: workflow.currentLevel > 2 ? 'completed' : workflow.currentLevel === 2 ? 'current' : 'pending' },
    { level: 3, role: 'Super Admin', status: workflow.currentLevel > 3 ? 'completed' : workflow.currentLevel === 3 ? 'current' : 'pending' },
  ].slice(0, workflow.totalLevels)

  const canTakeAction = workflow.status === 'pending' || workflow.status === 'in-progress'

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">{workflow.title}</h2>
          <p className="text-gray-600 mt-1">{workflow.description}</p>
          <div className="flex items-center space-x-3 mt-3">
            <Badge className={getTypeColor(workflow.type)}>
              {workflow.type.replace('-', ' ').toUpperCase()}
            </Badge>
            <Badge className={getPriorityColor(workflow.priority)}>
              {workflow.priority.toUpperCase()}
            </Badge>
            <Badge variant={
              workflow.status === 'approved' ? 'default' :
              workflow.status === 'rejected' ? 'destructive' :
              workflow.status === 'in-progress' ? 'secondary' : 'outline'
            }>
              {getStatusIcon(workflow.status)}
              <span className="ml-1">{workflow.status.replace('-', ' ').toUpperCase()}</span>
            </Badge>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Workflow ID</p>
          <p className="font-mono text-sm">{workflow.id}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Workflow Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Workflow Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Submitted By</label>
                <p className="text-sm font-medium">{workflow.submittedBy}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Submitted At</label>
                <p className="text-sm font-medium">{new Date(workflow.submittedAt).toLocaleString()}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Due Date</label>
                <p className="text-sm font-medium">
                  {workflow.dueDate ? new Date(workflow.dueDate).toLocaleDateString() : 'Not set'}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Assigned To</label>
                <p className="text-sm font-medium">{workflow.assignedTo}</p>
              </div>
            </div>
            <Separator />
            <div>
              <label className="text-sm font-medium text-gray-500">Related ID</label>
              <p className="text-sm font-medium font-mono">{workflow.relatedId}</p>
            </div>
          </CardContent>
        </Card>

        {/* Progress Tracking */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5" />
              <span>Progress Tracking</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Overall Progress</span>
                <span className="font-medium">{Math.round(progressPercentage)}%</span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
              <p className="text-xs text-gray-500">
                Level {workflow.currentLevel} of {workflow.totalLevels}
              </p>
            </div>
            <Separator />
            <div>
              <label className="text-sm font-medium text-gray-500 mb-3 block">Workflow Steps</label>
              <div className="space-y-3">
                {workflowSteps.map((step, index) => (
                  <div key={step.level} className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                      step.status === 'completed' ? 'bg-green-100 text-green-700' :
                      step.status === 'current' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {step.status === 'completed' ? (
                        <CheckCircle className="h-4 w-4" />
                      ) : (
                        step.level
                      )}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${
                        step.status === 'current' ? 'text-blue-700' : 'text-gray-700'
                      }`}>
                        {step.role}
                      </p>
                      <p className="text-xs text-gray-500">Level {step.level}</p>
                    </div>
                    <Badge variant={
                      step.status === 'completed' ? 'default' :
                      step.status === 'current' ? 'secondary' : 'outline'
                    } className="text-xs">
                      {step.status.toUpperCase()}
                    </Badge>
                    {index < workflowSteps.length - 1 && (
                      <ArrowRight className="h-4 w-4 text-gray-400" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5" />
            <span>Activity Timeline</span>
          </CardTitle>
          <CardDescription>Track all actions and changes made to this workflow</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start space-x-4 p-4 border rounded-lg">
              <Avatar className="h-8 w-8">
                <AvatarFallback>SY</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-sm">Workflow Created</p>
                  <p className="text-xs text-gray-500">{new Date(workflow.submittedAt).toLocaleString()}</p>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  Workflow initiated by {workflow.submittedBy}
                </p>
              </div>
            </div>
            
            {workflow.status === 'in-progress' && (
              <div className="flex items-start space-x-4 p-4 border rounded-lg bg-blue-50">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>AD</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-sm">Under Review</p>
                    <p className="text-xs text-gray-500">Current</p>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    Currently being reviewed by {workflow.assignedTo}
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Action Panel */}
      {canTakeAction && (onApprove || onReject) && (
        <Card>
          <CardHeader>
            <CardTitle>Take Action</CardTitle>
            <CardDescription>
              Review and take action on this workflow item
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="comments">Comments</Label>
              <Textarea
                id="comments"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Add your comments or feedback..."
                rows={3}
              />
            </div>
            <div className="flex space-x-4">
              {onApprove && (
                <Button 
                  onClick={handleApprove} 
                  disabled={isProcessing}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  {isProcessing ? 'Processing...' : 'Approve'}
                </Button>
              )}
              {onReject && (
                <Button 
                  onClick={handleReject} 
                  disabled={isProcessing}
                  variant="destructive"
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  {isProcessing ? 'Processing...' : 'Reject'}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
