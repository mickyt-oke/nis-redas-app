"use client"

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Save, Edit, FileText, ImageIcon, User, Calendar, Hash, Clock, CheckCircle, XCircle, Archive } from 'lucide-react'

interface Document {
  id: string
  name: string
  type: 'passport' | 'visa' | 'renewal' | 'replacement'
  fileType: 'pdf' | 'jpg' | 'png'
  applicantName: string
  applicationNumber: string
  uploadDate: string
  status: 'pending' | 'approved' | 'rejected' | 'archived'
  size: string
  uploadedBy: string
  description?: string
}

interface DocumentDetailsProps {
  document: Document
  onClose: () => void
}

export function DocumentDetails({ document, onClose }: DocumentDetailsProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedDocument, setEditedDocument] = useState(document)

  const handleSave = () => {
    // Implement save logic
    console.log('Saving document:', editedDocument)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditedDocument(document)
    setIsEditing(false)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-500" />
      case 'archived':
        return <Archive className="h-5 w-5 text-gray-500" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      approved: 'default',
      pending: 'secondary',
      rejected: 'destructive',
      archived: 'outline'
    } as const

    return (
      <Badge variant={variants[status as keyof typeof variants] || 'secondary'}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    )
  }

  // Mock activity log
  const activityLog = [
    {
      id: '1',
      action: 'Document uploaded',
      user: document.uploadedBy,
      timestamp: document.uploadDate,
      details: 'Document uploaded to the system'
    },
    {
      id: '2',
      action: 'Status updated',
      user: 'System',
      timestamp: '2024-01-16',
      details: `Status changed to ${document.status}`
    },
    {
      id: '3',
      action: 'Metadata updated',
      user: 'Jane Smith',
      timestamp: '2024-01-17',
      details: 'Updated applicant information'
    }
  ]

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {document.fileType === 'pdf' ? (
                <FileText className="h-6 w-6 text-red-500" />
              ) : (
                <ImageIcon className="h-6 w-6 text-blue-500" />
              )}
              <div>
                <DialogTitle className="text-xl">{document.name}</DialogTitle>
                <div className="flex items-center space-x-2 mt-1">
                  {getStatusIcon(document.status)}
                  {getStatusBadge(document.status)}
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {!isEditing ? (
                <Button variant="outline" onClick={() => setIsEditing(true)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              ) : (
                <>
                  <Button variant="outline" onClick={handleCancel}>
                    Cancel
                  </Button>
                  <Button onClick={handleSave}>
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                </>
              )}
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-1">
            {/* Document Information */}
            <Card>
              <CardHeader>
                <CardTitle>Document Information</CardTitle>
                <CardDescription>
                  Basic information about the document
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fileName">File Name</Label>
                    {isEditing ? (
                      <Input
                        id="fileName"
                        value={editedDocument.name}
                        onChange={(e) => setEditedDocument({
                          ...editedDocument,
                          name: e.target.value
                        })}
                      />
                    ) : (
                      <p className="text-sm mt-1 p-2 bg-gray-50 rounded">
                        {document.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="fileType">File Type</Label>
                    <p className="text-sm mt-1 p-2 bg-gray-50 rounded uppercase">
                      {document.fileType}
                    </p>
                  </div>
                </div>

                <div>
                  <Label htmlFor="applicantName">Applicant Name</Label>
                  {isEditing ? (
                    <Input
                      id="applicantName"
                      value={editedDocument.applicantName}
                      onChange={(e) => setEditedDocument({
                        ...editedDocument,
                        applicantName: e.target.value
                      })}
                    />
                  ) : (
                    <p className="text-sm mt-1 p-2 bg-gray-50 rounded">
                      {document.applicantName}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="applicationNumber">Application Number</Label>
                  {isEditing ? (
                    <Input
                      id="applicationNumber"
                      value={editedDocument.applicationNumber}
                      onChange={(e) => setEditedDocument({
                        ...editedDocument,
                        applicationNumber: e.target.value
                      })}
                    />
                  ) : (
                    <p className="text-sm mt-1 p-2 bg-gray-50 rounded font-mono">
                      {document.applicationNumber}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="documentType">Document Type</Label>
                    {isEditing ? (
                      <Select
                        value={editedDocument.type}
                        onValueChange={(value) => setEditedDocument({
                          ...editedDocument,
                          type: value as any
                        })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="passport">Passport</SelectItem>
                          <SelectItem value="visa">Visa</SelectItem>
                          <SelectItem value="renewal">Renewal</SelectItem>
                          <SelectItem value="replacement">Replacement</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <p className="text-sm mt-1 p-2 bg-gray-50 rounded capitalize">
                        {document.type}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="status">Status</Label>
                    {isEditing ? (
                      <Select
                        value={editedDocument.status}
                        onValueChange={(value) => setEditedDocument({
                          ...editedDocument,
                          status: value as any
                        })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="approved">Approved</SelectItem>
                          <SelectItem value="rejected">Rejected</SelectItem>
                          <SelectItem value="archived">Archived</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="mt-1">
                        {getStatusBadge(document.status)}
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Description</Label>
                  {isEditing ? (
                    <Textarea
                      id="description"
                      value={editedDocument.description || ''}
                      onChange={(e) => setEditedDocument({
                        ...editedDocument,
                        description: e.target.value
                      })}
                      rows={3}
                    />
                  ) : (
                    <p className="text-sm mt-1 p-2 bg-gray-50 rounded min-h-[60px]">
                      {document.description || 'No description provided'}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* System Information */}
            <Card>
              <CardHeader>
                <CardTitle>System Information</CardTitle>
                <CardDescription>
                  System-generated information and metadata
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Document ID</Label>
                  <p className="text-sm mt-1 p-2 bg-gray-50 rounded font-mono">
                    {document.id}
                  </p>
                </div>

                <div>
                  <Label>File Size</Label>
                  <p className="text-sm mt-1 p-2 bg-gray-50 rounded">
                    {document.size}
                  </p>
                </div>

                <div>
                  <Label>Upload Date</Label>
                  <div className="flex items-center space-x-2 mt-1 p-2 bg-gray-50 rounded">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{document.uploadDate}</span>
                  </div>
                </div>

                <div>
                  <Label>Uploaded By</Label>
                  <div className="flex items-center space-x-2 mt-1 p-2 bg-gray-50 rounded">
                    <User className="h-4 w-4 text-gray-400" />
                    <span className="text-sm">{document.uploadedBy}</span>
                  </div>
                </div>

                <Separator />

                <div>
                  <Label>Quick Actions</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <Button variant="outline" size="sm">
                      Download
                    </Button>
                    <Button variant="outline" size="sm">
                      Preview
                    </Button>
                    <Button variant="outline" size="sm">
                      Archive
                    </Button>
                    <Button variant="destructive" size="sm">
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Activity Log */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Activity Log</CardTitle>
                <CardDescription>
                  Recent activities and changes to this document
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activityLog.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-sm">{activity.action}</p>
                          <span className="text-xs text-gray-500">{activity.timestamp}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{activity.details}</p>
                        <p className="text-xs text-gray-500 mt-1">by {activity.user}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
