"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FileText, Image, File, Download, Eye, Search, Filter, Calendar, Building, Shield, Tag } from 'lucide-react'
import { Document } from '@/types/archiving'

// Mock recent documents
const mockRecentDocuments: Document[] = [
  {
    id: '1',
    title: 'Annual Budget Report 2024',
    description: 'Comprehensive budget analysis and projections for fiscal year 2024',
    fileName: 'budget-report-2024.pdf',
    fileType: 'application/pdf',
    fileSize: 2048576,
    uploadDate: '2024-01-15T10:30:00Z',
    lastModified: '2024-01-15T10:30:00Z',
    category: 'financial',
    subcategory: 'budget',
    confidentialityLevel: 'Internal',
    retentionPeriod: 7,
    tags: ['budget', '2024', 'financial', 'annual'],
    referenceNumber: 'FIN-2024-001',
    department: 'finance',
    uploadedBy: 'John Doe',
    status: 'Active',
    ocrText: 'Budget analysis shows 15% increase in operational costs...',
    legalHold: false
  },
  {
    id: '2',
    title: 'Staff Training Manual',
    description: 'Updated training procedures for new staff members',
    fileName: 'training-manual-v2.docx',
    fileType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    fileSize: 1536000,
    uploadDate: '2024-01-10T14:20:00Z',
    lastModified: '2024-01-12T09:15:00Z',
    category: 'administrative',
    subcategory: 'training',
    confidentialityLevel: 'Internal',
    retentionPeriod: 5,
    tags: ['training', 'staff', 'manual', 'procedures'],
    referenceNumber: 'HR-2024-005',
    department: 'human-resources',
    uploadedBy: 'Jane Smith',
    status: 'Active',
    ocrText: 'Training procedures include orientation, safety protocols...',
    legalHold: false
  },
  {
    id: '3',
    title: 'Security Incident Report',
    description: 'Detailed report of security breach on January 8th',
    fileName: 'security-incident-20240108.pdf',
    fileType: 'application/pdf',
    fileSize: 512000,
    uploadDate: '2024-01-09T16:45:00Z',
    lastModified: '2024-01-09T16:45:00Z',
    category: 'operational',
    subcategory: 'security',
    confidentialityLevel: 'Confidential',
    retentionPeriod: 10,
    tags: ['security', 'incident', 'breach', 'investigation'],
    referenceNumber: 'SEC-2024-003',
    department: 'investigation',
    uploadedBy: 'Mike Johnson',
    status: 'Active',
    ocrText: 'Security breach detected at 14:30 on January 8th...',
    legalHold: true
  },
  {
    id: '4',
    title: 'Visa Application Guidelines',
    description: 'Updated guidelines for visa application processing',
    fileName: 'visa-guidelines-2024.pdf',
    fileType: 'application/pdf',
    fileSize: 1024000,
    uploadDate: '2024-01-08T11:15:00Z',
    lastModified: '2024-01-08T11:15:00Z',
    category: 'operational',
    subcategory: 'guidelines',
    confidentialityLevel: 'Public',
    retentionPeriod: 3,
    tags: ['visa', 'guidelines', 'application', 'processing'],
    referenceNumber: 'VISA-2024-002',
    department: 'visa',
    uploadedBy: 'Sarah Wilson',
    status: 'Active',
    ocrText: 'Visa application processing requires following documents...',
    legalHold: false
  },
  {
    id: '5',
    title: 'IT Infrastructure Audit',
    description: 'Quarterly audit of IT systems and infrastructure',
    fileName: 'it-audit-q1-2024.xlsx',
    fileType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    fileSize: 768000,
    uploadDate: '2024-01-05T16:30:00Z',
    lastModified: '2024-01-05T16:30:00Z',
    category: 'technical',
    subcategory: 'audit',
    confidentialityLevel: 'Confidential',
    retentionPeriod: 5,
    tags: ['audit', 'IT', 'infrastructure', 'quarterly'],
    referenceNumber: 'ICT-2024-001',
    department: 'ict',
    uploadedBy: 'David Brown',
    status: 'Active',
    ocrText: 'Infrastructure audit reveals need for server upgrades...',
    legalHold: false
  }
]

export function RecentDocuments() {
  const [documents, setDocuments] = useState<Document[]>(mockRecentDocuments)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('uploadDate')
  const [filterBy, setFilterBy] = useState('')

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith('image/')) return <Image className="h-4 w-4" />
    if (fileType === 'application/pdf') return <FileText className="h-4 w-4" />
    return <File className="h-4 w-4" />
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getConfidentialityColor = (level: string) => {
    switch (level) {
      case 'Public': return 'bg-green-100 text-green-800'
      case 'Internal': return 'bg-blue-100 text-blue-800'
      case 'Confidential': return 'bg-orange-100 text-orange-800'
      case 'Restricted': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredAndSortedDocuments = documents
    .filter(doc => {
      if (searchQuery && !doc.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !doc.description?.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false
      }
      if (filterBy && doc.category !== filterBy) return false
      return true
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title)
        case 'uploadDate':
          return new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
        case 'fileSize':
          return b.fileSize - a.fileSize
        default:
          return 0
      }
    })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Document Library</h2>
        <p className="text-muted-foreground">
          Browse and manage archived documents
        </p>
      </div>

      {/* Search and Filter Controls */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search documents..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={filterBy} onValueChange={setFilterBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All categories</SelectItem>
                  <SelectItem value="administrative">Administrative</SelectItem>
                  <SelectItem value="financial">Financial</SelectItem>
                  <SelectItem value="legal">Legal</SelectItem>
                  <SelectItem value="operational">Operational</SelectItem>
                  <SelectItem value="personnel">Personnel</SelectItem>
                  <SelectItem value="technical">Technical</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="uploadDate">Upload Date</SelectItem>
                  <SelectItem value="title">Title</SelectItem>
                  <SelectItem value="fileSize">File Size</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Documents Grid */}
      <div className="grid gap-4">
        {filteredAndSortedDocuments.map((doc) => (
          <Card key={doc.id} className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  {getFileIcon(doc.fileType)}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="font-semibold text-lg">{doc.title}</h3>
                      <Badge className={getConfidentialityColor(doc.confidentialityLevel)}>
                        <Shield className="h-3 w-3 mr-1" />
                        {doc.confidentialityLevel}
                      </Badge>
                      {doc.legalHold && (
                        <Badge variant="destructive">Legal Hold</Badge>
                      )}
                    </div>
                    
                    <p className="text-gray-600 mb-3">{doc.description}</p>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-3">
                      <span className="flex items-center">
                        <FileText className="h-3 w-3 mr-1" />
                        {doc.fileName}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(doc.uploadDate).toLocaleDateString()}
                      </span>
                      <span className="flex items-center">
                        <Building className="h-3 w-3 mr-1" />
                        {doc.department.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </span>
                      <span>{formatFileSize(doc.fileSize)}</span>
                      {doc.referenceNumber && (
                        <span className="font-mono">{doc.referenceNumber}</span>
                      )}
                    </div>

                    {doc.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {doc.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            <Tag className="h-2 w-2 mr-1" />
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 ml-4">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredAndSortedDocuments.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No documents found</h3>
            <p className="text-gray-500">
              {searchQuery || filterBy 
                ? 'Try adjusting your search or filter criteria'
                : 'No documents have been uploaded yet'
              }
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
