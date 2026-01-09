"use client"

import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Download, ZoomIn, ZoomOut, RotateCw, Maximize2, FileText, ImageIcon, User, Calendar, Hash, FileType } from 'lucide-react'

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

interface DocumentPreviewProps {
  document: Document
  onClose: () => void
}

export function DocumentPreview({ document, onClose }: DocumentPreviewProps) {
  const [zoom, setZoom] = useState(100)
  const [rotation, setRotation] = useState(0)

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 25, 200))
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 25, 50))
  const handleRotate = () => setRotation(prev => (prev + 90) % 360)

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

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl h-[90vh] flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {document.fileType === 'pdf' ? (
                <FileText className="h-6 w-6 text-red-500" />
              ) : (
                <ImageIcon className="h-6 w-6 text-blue-500" />
              )}
              <div>
                <DialogTitle className="text-lg">{document.name}</DialogTitle>
                <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                  <span className="flex items-center space-x-1">
                    <User className="h-3 w-3" />
                    <span>{document.applicantName}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Hash className="h-3 w-3" />
                    <span>{document.applicationNumber}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>{document.uploadDate}</span>
                  </span>
                  {getStatusBadge(document.status)}
                </div>
              </div>
            </div>
            
            {/* Preview Controls */}
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={handleZoomOut}>
                <ZoomOut className="h-4 w-4" />
              </Button>
              <span className="text-sm font-medium min-w-[60px] text-center">
                {zoom}%
              </span>
              <Button variant="outline" size="sm" onClick={handleZoomIn}>
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Separator orientation="vertical" className="h-6" />
              <Button variant="outline" size="sm" onClick={handleRotate}>
                <RotateCw className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Maximize2 className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 flex overflow-hidden">
          {/* Document Preview Area */}
          <div className="flex-1 bg-gray-100 rounded-lg overflow-auto p-4">
            <div className="flex items-center justify-center h-full">
              {document.fileType === 'pdf' ? (
                <div 
                  className="bg-white shadow-lg rounded-lg overflow-hidden"
                  style={{ 
                    transform: `scale(${zoom / 100}) rotate(${rotation}deg)`,
                    transformOrigin: 'center'
                  }}
                >
                  {/* PDF Preview Placeholder */}
                  <div className="w-[600px] h-[800px] bg-white border flex flex-col">
                    <div className="bg-red-50 p-4 border-b">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-5 w-5 text-red-500" />
                        <span className="font-medium">PDF Document</span>
                      </div>
                    </div>
                    <div className="flex-1 p-8 space-y-4">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-4 bg-gray-200 rounded w-full"></div>
                      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                      <div className="h-8 bg-gray-100 rounded w-full mt-8"></div>
                      <div className="grid grid-cols-2 gap-4 mt-8">
                        <div className="h-32 bg-gray-100 rounded"></div>
                        <div className="h-32 bg-gray-100 rounded"></div>
                      </div>
                      <div className="space-y-2 mt-8">
                        <div className="h-3 bg-gray-200 rounded w-full"></div>
                        <div className="h-3 bg-gray-200 rounded w-4/5"></div>
                        <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div 
                  className="bg-white shadow-lg rounded-lg overflow-hidden"
                  style={{ 
                    transform: `scale(${zoom / 100}) rotate(${rotation}deg)`,
                    transformOrigin: 'center'
                  }}
                >
                  {/* Image Preview Placeholder */}
                  <div className="w-[500px] h-[600px] bg-gradient-to-br from-blue-50 to-purple-50 border flex items-center justify-center">
                    <div className="text-center">
                      <ImageIcon className="h-16 w-16 text-blue-400 mx-auto mb-4" />
                      <p className="text-gray-600 font-medium">{document.name}</p>
                      <p className="text-sm text-gray-500 mt-2">
                        {document.fileType.toUpperCase()} Image • {document.size}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Document Information Sidebar */}
          <div className="w-80 bg-white border-l p-6 overflow-y-auto">
            <h3 className="font-semibold text-lg mb-4">Document Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">File Name</label>
                <p className="text-sm mt-1">{document.name}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">Applicant Name</label>
                <p className="text-sm mt-1">{document.applicantName}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">Application Number</label>
                <p className="text-sm mt-1 font-mono">{document.applicationNumber}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">Document Type</label>
                <p className="text-sm mt-1 capitalize">{document.type}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">File Type</label>
                <div className="flex items-center space-x-2 mt-1">
                  <FileType className="h-4 w-4 text-gray-400" />
                  <span className="text-sm uppercase">{document.fileType}</span>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">File Size</label>
                <p className="text-sm mt-1">{document.size}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">Upload Date</label>
                <p className="text-sm mt-1">{document.uploadDate}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">Uploaded By</label>
                <p className="text-sm mt-1">{document.uploadedBy}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">Status</label>
                <div className="mt-1">
                  {getStatusBadge(document.status)}
                </div>
              </div>

              {document.description && (
                <div>
                  <label className="text-sm font-medium text-gray-500">Description</label>
                  <p className="text-sm mt-1 text-gray-700">{document.description}</p>
                </div>
              )}
            </div>

            <Separator className="my-6" />

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button className="w-full" variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Download Document
              </Button>
              
              {document.status === 'pending' && (
                <>
                  <Button className="w-full" variant="default">
                    Approve Document
                  </Button>
                  <Button className="w-full" variant="destructive">
                    Reject Document
                  </Button>
                </>
              )}
              
              <Button className="w-full" variant="outline">
                Edit Metadata
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
