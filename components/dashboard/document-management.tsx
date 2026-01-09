"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Shield, ArrowLeft, Search, Filter, Eye, Download, Edit, Trash2, MoreHorizontal, FileText, Image, Calendar, User, Archive, CheckCircle, Clock, XCircle } from 'lucide-react'
import Link from 'next/link'
import { DocumentPreview } from './document-preview'
import { DocumentDetails } from './document-details'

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

export function DocumentManagement() {
  const [selectedDocuments, setSelectedDocuments] = useState<string[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [previewDocument, setPreviewDocument] = useState<Document | null>(null)
  const [detailsDocument, setDetailsDocument] = useState<Document | null>(null)

  // Mock data
  const documents: Document[] = [
    {
      id: '1',
      name: 'Passport_Application_001.pdf',
      type: 'passport',
      fileType: 'pdf',
      applicantName: 'John Doe',
      applicationNumber: 'NIS/2024/001',
      uploadDate: '2024-01-15',
      status: 'approved',
      size: '2.4 MB',
      uploadedBy: 'Jane Smith',
      description: 'New passport application with all required documents'
    },
    {
      id: '2',
      name: 'Visa_Document_045.pdf',
      type: 'visa',
      fileType: 'pdf',
      applicantName: 'Mary Johnson',
      applicationNumber: 'NIS/2024/045',
      uploadDate: '2024-01-14',
      status: 'pending',
      size: '1.8 MB',
      uploadedBy: 'John Doe',
      description: 'Tourist visa application for UK'
    },
    {
      id: '3',
      name: 'ID_Verification_023.jpg',
      type: 'renewal',
      fileType: 'jpg',
      applicantName: 'David Wilson',
      applicationNumber: 'NIS/2024/023',
      uploadDate: '2024-01-13',
      status: 'rejected',
      size: '856 KB',
      uploadedBy: 'Jane Smith',
      description: 'Passport renewal with updated photo'
    },
    {
      id: '4',
      name: 'Replacement_Doc_078.pdf',
      type: 'replacement',
      fileType: 'pdf',
      applicantName: 'Sarah Brown',
      applicationNumber: 'NIS/2024/078',
      uploadDate: '2024-01-12',
      status: 'archived',
      size: '3.2 MB',
      uploadedBy: 'John Doe',
      description: 'Lost passport replacement application'
    },
    {
      id: '5',
      name: 'Passport_Photo_156.png',
      type: 'passport',
      fileType: 'png',
      applicantName: 'Michael Davis',
      applicationNumber: 'NIS/2024/156',
      uploadDate: '2024-01-11',
      status: 'pending',
      size: '1.2 MB',
      uploadedBy: 'Jane Smith',
      description: 'Passport photo for new application'
    }
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-500" />
      case 'archived':
        return <Archive className="h-4 w-4 text-gray-500" />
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

  const getFileIcon = (fileType: string) => {
    return fileType === 'pdf' ? (
      <FileText className="h-4 w-4 text-red-500" />
    ) : (
      <Image className="h-4 w-4 text-blue-500" />
    )
  }

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.applicationNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || doc.status === statusFilter
    const matchesType = typeFilter === 'all' || doc.type === typeFilter
    
    return matchesSearch && matchesStatus && matchesType
  })

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedDocuments(filteredDocuments.map(doc => doc.id))
    } else {
      setSelectedDocuments([])
    }
  }

  const handleSelectDocument = (documentId: string, checked: boolean) => {
    if (checked) {
      setSelectedDocuments([...selectedDocuments, documentId])
    } else {
      setSelectedDocuments(selectedDocuments.filter(id => id !== documentId))
    }
  }

  const handleBulkAction = (action: string) => {
    console.log(`Performing ${action} on documents:`, selectedDocuments)
    // Implement bulk actions
    setSelectedDocuments([])
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center py-4">
            <Button variant="ghost" size="sm" asChild className="mr-4">
              <Link href="/dashboard/user">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <Shield className="h-8 w-8 text-green-600 mr-3" />
            <h1 className="text-xl font-bold text-gray-900">Document Management</h1>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Document Management</h1>
          <p className="text-gray-600">
            View, manage, and preview all uploaded documents
          </p>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filters & Search</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search documents, applicants, or application numbers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>

              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="passport">Passport</SelectItem>
                  <SelectItem value="visa">Visa</SelectItem>
                  <SelectItem value="renewal">Renewal</SelectItem>
                  <SelectItem value="replacement">Replacement</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Bulk Actions */}
        {selectedDocuments.length > 0 && (
          <Card className="mb-6">
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  {selectedDocuments.length} document(s) selected
                </span>
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleBulkAction('approve')}
                  >
                    Approve Selected
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => handleBulkAction('archive')}
                  >
                    Archive Selected
                  </Button>
                  <Button 
                    size="sm" 
                    variant="destructive"
                    onClick={() => handleBulkAction('delete')}
                  >
                    Delete Selected
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Documents Table */}
        <Card>
          <CardHeader>
            <CardTitle>Documents ({filteredDocuments.length})</CardTitle>
            <CardDescription>
              Manage and preview all uploaded documents
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectedDocuments.length === filteredDocuments.length && filteredDocuments.length > 0}
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead>Document</TableHead>
                    <TableHead>Applicant</TableHead>
                    <TableHead>Application #</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Upload Date</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredDocuments.map((document) => (
                    <TableRow key={document.id}>
                      <TableCell>
                        <Checkbox
                          checked={selectedDocuments.includes(document.id)}
                          onCheckedChange={(checked) => 
                            handleSelectDocument(document.id, checked as boolean)
                          }
                        />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          {getFileIcon(document.fileType)}
                          <div>
                            <p className="font-medium text-sm">{document.name}</p>
                            <p className="text-xs text-gray-500">
                              Uploaded by {document.uploadedBy}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4 text-gray-400" />
                          <span className="text-sm">{document.applicantName}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <code className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {document.applicationNumber}
                        </code>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {document.type.charAt(0).toUpperCase() + document.type.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(document.status)}
                          {getStatusBadge(document.status)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm">{document.uploadDate}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-gray-600">{document.size}</span>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setPreviewDocument(document)}>
                              <Eye className="h-4 w-4 mr-2" />
                              Preview
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setDetailsDocument(document)}>
                              <FileText className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit Metadata
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredDocuments.length === 0 && (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No documents found</h3>
                <p className="text-gray-500 mb-4">
                  {searchTerm || statusFilter !== 'all' || typeFilter !== 'all'
                    ? 'Try adjusting your search or filters'
                    : 'Upload your first document to get started'
                  }
                </p>
                <Button asChild>
                  <Link href="/dashboard/user/upload">Upload Document</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Document Preview Modal */}
      {previewDocument && (
        <DocumentPreview
          document={previewDocument}
          onClose={() => setPreviewDocument(null)}
        />
      )}

      {/* Document Details Modal */}
      {detailsDocument && (
        <DocumentDetails
          document={detailsDocument}
          onClose={() => setDetailsDocument(null)}
        />
      )}
    </div>
  )
}
