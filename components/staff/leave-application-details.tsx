"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Calendar, Clock, CheckCircle, XCircle, AlertTriangle, User, Phone, MapPin, FileText, Download } from 'lucide-react'
import { LeaveApplication } from '@/types/staff'

interface LeaveApplicationDetailsProps {
  application: LeaveApplication
  onApprove?: (id: string, comments: string) => void
  onReject?: (id: string, comments: string) => void
}

export function LeaveApplicationDetails({ application, onApprove, onReject }: LeaveApplicationDetailsProps) {
  const [comments, setComments] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleApprove = async () => {
    if (!onApprove) return
    setIsProcessing(true)
    await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
    onApprove(application.id, comments)
    setIsProcessing(false)
  }

  const handleReject = async () => {
    if (!onReject) return
    setIsProcessing(true)
    await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
    onReject(application.id, comments)
    setIsProcessing(false)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="h-4 w-4 text-yellow-600" />
      case 'approved': return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'rejected': return <XCircle className="h-4 w-4 text-red-600" />
      default: return <AlertTriangle className="h-4 w-4 text-gray-600" />
    }
  }

  const getLeaveTypeBadge = (type: LeaveApplication['leaveType']) => {
    const colors = {
      annual: 'bg-blue-100 text-blue-800',
      sick: 'bg-red-100 text-red-800',
      maternity: 'bg-pink-100 text-pink-800',
      paternity: 'bg-green-100 text-green-800',
      compassionate: 'bg-purple-100 text-purple-800',
      study: 'bg-yellow-100 text-yellow-800',
      special: 'bg-gray-100 text-gray-800',
    }
    return (
      <Badge className={colors[type]}>
        {type.replace('-', ' ').toUpperCase()}
      </Badge>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-4">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="text-lg">
              {application.staffName.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{application.staffName}</h2>
            <p className="text-gray-600">{application.staffId}</p>
            <div className="flex items-center space-x-2 mt-2">
              {getLeaveTypeBadge(application.leaveType)}
              <Badge variant={
                application.status === 'approved' ? 'default' :
                application.status === 'rejected' ? 'destructive' :
                application.status === 'pending' ? 'outline' : 'secondary'
              }>
                {application.status.toUpperCase()}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leave Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Leave Details</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Start Date</label>
                <p className="text-sm font-medium">{new Date(application.startDate).toLocaleDateString()}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">End Date</label>
                <p className="text-sm font-medium">{new Date(application.endDate).toLocaleDateString()}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Duration</label>
                <p className="text-sm font-medium">{application.duration} days</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Submitted</label>
                <p className="text-sm font-medium">{new Date(application.submittedAt).toLocaleDateString()}</p>
              </div>
            </div>
            <Separator />
            <div>
              <label className="text-sm font-medium text-gray-500">Reason</label>
              <p className="text-sm mt-1">{application.reason}</p>
            </div>
            {application.reliefOfficer && (
              <div>
                <label className="text-sm font-medium text-gray-500">Relief Officer</label>
                <p className="text-sm mt-1">{application.reliefOfficer}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span>Contact Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-3">
              <Phone className="h-4 w-4 text-gray-400" />
              <span className="text-sm">{application.contactPhone}</span>
            </div>
            <div className="flex items-start space-x-3">
              <MapPin className="h-4 w-4 text-gray-400 mt-1" />
              <span className="text-sm">{application.contactAddress}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Approval Workflow */}
      <Card>
        <CardHeader>
          <CardTitle>Approval Workflow</CardTitle>
          <CardDescription>Track the approval process through different levels</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {application.approvalWorkflow.map((workflow, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="flex-shrink-0">
                  {getStatusIcon(workflow.status)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm">Level {workflow.level}: {workflow.approverRole}</p>
                      {workflow.approverName && (
                        <p className="text-xs text-gray-600">{workflow.approverName}</p>
                      )}
                    </div>
                    <Badge variant={
                      workflow.status === 'approved' ? 'default' :
                      workflow.status === 'rejected' ? 'destructive' : 'outline'
                    }>
                      {workflow.status.toUpperCase()}
                    </Badge>
                  </div>
                  {workflow.comments && (
                    <p className="text-sm text-gray-600 mt-2">{workflow.comments}</p>
                  )}
                  {workflow.actionDate && (
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(workflow.actionDate).toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Attachments */}
      {application.attachments.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Supporting Documents</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {application.attachments.map((attachment, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-4 w-4 text-gray-400" />
                    <span className="text-sm font-medium">{attachment.name}</span>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      {application.status === 'pending' && (onApprove || onReject) && (
        <Card>
          <CardHeader>
            <CardTitle>Take Action</CardTitle>
            <CardDescription>Approve or reject this leave application</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="comments">Comments (Optional)</Label>
              <Textarea
                id="comments"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Add any comments or feedback..."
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
