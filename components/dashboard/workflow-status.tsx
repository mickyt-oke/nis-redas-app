"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { Clock, CheckCircle, XCircle, AlertTriangle, Users, FileText } from 'lucide-react'

const workflowStages = [
  {
    stage: 'Submission',
    count: 234,
    percentage: 100,
    status: 'active',
    icon: FileText,
    color: 'text-blue-600'
  },
  {
    stage: 'Initial Review',
    count: 189,
    percentage: 81,
    status: 'active',
    icon: Users,
    color: 'text-purple-600'
  },
  {
    stage: 'Vetting',
    count: 156,
    percentage: 67,
    status: 'active',
    icon: AlertTriangle,
    color: 'text-yellow-600'
  },
  {
    stage: 'Approval',
    count: 134,
    percentage: 57,
    status: 'active',
    icon: CheckCircle,
    color: 'text-green-600'
  },
  {
    stage: 'Completed',
    count: 128,
    percentage: 55,
    status: 'completed',
    icon: CheckCircle,
    color: 'text-green-600'
  }
]

const pendingActions = [
  {
    id: 1,
    title: 'Passport Applications - Batch #2024-001',
    assignee: 'John Smith (Vetter)',
    dueDate: '2024-01-20',
    priority: 'high',
    count: 23
  },
  {
    id: 2,
    title: 'Visa Renewals - Batch #2024-002',
    assignee: 'Sarah Johnson (Approver)',
    dueDate: '2024-01-22',
    priority: 'medium',
    count: 15
  },
  {
    id: 3,
    title: 'Document Corrections - Batch #2024-003',
    assignee: 'Mike Davis (Vetter)',
    dueDate: '2024-01-25',
    priority: 'low',
    count: 8
  }
]

export default function WorkflowStatus() {
  return (
    <>
      {/* Workflow Pipeline */}
      <Card>
        <CardHeader>
          <CardTitle>Workflow Pipeline</CardTitle>
          <CardDescription>Current status of document processing stages</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {workflowStages.map((stage, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <stage.icon className={`h-5 w-5 ${stage.color}`} />
                  <span className="font-medium text-sm">{stage.stage}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">{stage.count} docs</span>
                  <Badge variant={stage.status === 'completed' ? 'default' : 'secondary'}>
                    {stage.percentage}%
                  </Badge>
                </div>
              </div>
              <Progress value={stage.percentage} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Pending Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Pending Actions</CardTitle>
          <CardDescription>Tasks requiring immediate attention</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {pendingActions.map((action) => (
            <div key={action.id} className="p-4 border rounded-lg space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <h4 className="font-medium text-sm">{action.title}</h4>
                  <p className="text-xs text-gray-600">{action.assignee}</p>
                </div>
                <Badge 
                  variant={
                    action.priority === 'high' ? 'destructive' :
                    action.priority === 'medium' ? 'default' : 'secondary'
                  }
                >
                  {action.priority}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span className="flex items-center space-x-1">
                    <FileText className="h-3 w-3" />
                    <span>{action.count} documents</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>Due {action.dueDate}</span>
                  </span>
                </div>
                <Button size="sm" variant="outline">
                  Review
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </>
  )
}
