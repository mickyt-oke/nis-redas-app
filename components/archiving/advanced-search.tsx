"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DatePicker } from '@/components/ui/date-picker'
import { Checkbox } from '@/components/ui/checkbox'
import { Search, Filter, X, Download, Eye, FileText, Image, File, Calendar, Tag, Building, Shield } from 'lucide-react'
import { Document, SearchFilters } from '@/types/archiving'

// Mock search results
const mockDocuments: Document[] = [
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
  }
]

export function AdvancedSearch() {
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    category: '',
    subcategory: '',
    confidentialityLevel: '',
    department: '',
    fileType: '',
    status: '',
    dateFrom: '',
    dateTo: '',
    tags: []
  })
  const [currentTag, setCurrentTag] = useState('')
  const [searchResults, setSearchResults] = useState<Document[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [selectedDocuments, setSelectedDocuments] = useState<string[]>([])

  const handleSearch = async () => {
    setIsSearching(true)
    
    // Simulate search delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Filter mock documents based on search criteria
    let results = mockDocuments.filter(doc => {
      if (filters.query && !doc.title.toLowerCase().includes(filters.query.toLowerCase()) && 
          !doc.description?.toLowerCase().includes(filters.query.toLowerCase()) &&
          !doc.ocrText?.toLowerCase().includes(filters.query.toLowerCase())) {
        return false
      }
      if (filters.category && doc.category !== filters.category) return false
      if (filters.confidentialityLevel && doc.confidentialityLevel !== filters.confidentialityLevel) return false
      if (filters.department && doc.department !== filters.department) return false
      if (filters.status && doc.status !== filters.status) return false
      if (filters.tags && filters.tags.length > 0) {
        const hasMatchingTag = filters.tags.some(tag => doc.tags.includes(tag))
        if (!hasMatchingTag) return false
      }
      return true
    })
    
    setSearchResults(results)
    setIsSearching(false)
  }

  const addTag = () => {
    if (currentTag.trim() && !filters.tags?.includes(currentTag.trim())) {
      setFilters(prev => ({
        ...prev,
        tags: [...(prev.tags || []), currentTag.trim()]
      }))
      setCurrentTag('')
    }
  }

  const removeTag = (tagToRemove: string) => {
    setFilters(prev => ({
      ...prev,
      tags: prev.tags?.filter(tag => tag !== tagToRemove) || []
    }))
  }

  const clearFilters = () => {
    setFilters({
      query: '',
      category: '',
      subcategory: '',
      confidentialityLevel: '',
      department: '',
      fileType: '',
      status: '',
      dateFrom: '',
      dateTo: '',
      tags: []
    })
    setSearchResults([])
  }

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

  const toggleDocumentSelection = (docId: string) => {
    setSelectedDocuments(prev => 
      prev.includes(docId) 
        ? prev.filter(id => id !== docId)
        : [...prev, docId]
    )
  }

  const selectAllDocuments = () => {
    if (selectedDocuments.length === searchResults.length) {
      setSelectedDocuments([])
    } else {
      setSelectedDocuments(searchResults.map(doc => doc.id))
    }
  }

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="flex space-x-2">
        <div className="flex-1">
          <Input
            placeholder="Search documents by title, description, or content..."
            value={filters.query}
            onChange={(e) => setFilters(prev => ({ ...prev, query: e.target.value }))}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
        </div>
        <Button onClick={handleSearch} disabled={isSearching}>
          <Search className="h-4 w-4 mr-2" />
          {isSearching ? 'Searching...' : 'Search'}
        </Button>
        <Button
          variant="outline"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="h-4 w-4 mr-2" />
          Filters
        </Button>
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <Card>
          <CardHeader>
            <CardTitle>Advanced Filters</CardTitle>
            <CardDescription>
              Refine your search with additional criteria
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={filters.category}
                  onValueChange={(value) => setFilters(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All categories" />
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
              </div>

              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Select
                  value={filters.department}
                  onValueChange={(value) => setFilters(prev => ({ ...prev, department: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All departments" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All departments</SelectItem>
                    <SelectItem value="visa">Visa</SelectItem>
                    <SelectItem value="passport">Passport</SelectItem>
                    <SelectItem value="border-management">Border Management</SelectItem>
                    <SelectItem value="migration">Migration</SelectItem>
                    <SelectItem value="investigation">Investigation</SelectItem>
                    <SelectItem value="ict">ICT</SelectItem>
                    <SelectItem value="works">Works</SelectItem>
                    <SelectItem value="human-resources">Human Resources</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                    <SelectItem value="prs">PRS</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confidentiality">Confidentiality</Label>
                <Select
                  value={filters.confidentialityLevel}
                  onValueChange={(value) => setFilters(prev => ({ ...prev, confidentialityLevel: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All levels" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All levels</SelectItem>
                    <SelectItem value="Public">Public</SelectItem>
                    <SelectItem value="Internal">Internal</SelectItem>
                    <SelectItem value="Confidential">Confidential</SelectItem>
                    <SelectItem value="Restricted">Restricted</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="dateFrom">Date From</Label>
                <DatePicker
                  date={filters.dateFrom ? new Date(filters.dateFrom) : undefined}
                  onSelect={(date) => setFilters(prev => ({ 
                    ...prev, 
                    dateFrom: date ? date.toISOString().split('T')[0] : '' 
                  }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dateTo">Date To</Label>
                <DatePicker
                  date={filters.dateTo ? new Date(filters.dateTo) : undefined}
                  onSelect={(date) => setFilters(prev => ({ 
                    ...prev, 
                    dateTo: date ? date.toISOString().split('T')[0] : '' 
                  }))}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">Tags</Label>
              <div className="flex space-x-2">
                <Input
                  id="tags"
                  value={currentTag}
                  onChange={(e) => setCurrentTag(e.target.value)}
                  placeholder="Add a tag filter"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                />
                <Button type="button" onClick={addTag} variant="outline">
                  Add
                </Button>
              </div>
              {filters.tags && filters.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {filters.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="cursor-pointer">
                      {tag}
                      <X
                        className="h-3 w-3 ml-1"
                        onClick={() => removeTag(tag)}
                      />
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={clearFilters}>
                Clear Filters
              </Button>
              <Button onClick={handleSearch} disabled={isSearching}>
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search Results */}
      {searchResults.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Search Results ({searchResults.length})</CardTitle>
                <CardDescription>
                  Found {searchResults.length} document{searchResults.length !== 1 ? 's' : ''} matching your criteria
                </CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  checked={selectedDocuments.length === searchResults.length}
                  onCheckedChange={selectAllDocuments}
                />
                <Label>Select All</Label>
                {selectedDocuments.length > 0 && (
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download ({selectedDocuments.length})
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {searchResults.map((doc) => (
                <div key={doc.id} className="border rounded-lg p-4 hover:bg-gray-50">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1">
                      <Checkbox
                        checked={selectedDocuments.includes(doc.id)}
                        onCheckedChange={() => toggleDocumentSelection(doc.id)}
                      />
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
                        
                        <p className="text-gray-600 mb-2">{doc.description}</p>
                        
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-2">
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
                          <div className="flex flex-wrap gap-1 mb-2">
                            {doc.tags.map((tag, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                <Tag className="h-2 w-2 mr-1" />
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}

                        {doc.ocrText && (
                          <div className="bg-gray-100 p-2 rounded text-sm">
                            <strong>Extracted text:</strong> {doc.ocrText.substring(0, 150)}...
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
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* No Results */}
      {searchResults.length === 0 && filters.query && !isSearching && (
        <Card>
          <CardContent className="text-center py-8">
            <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No documents found</h3>
            <p className="text-gray-500">
              Try adjusting your search criteria or clearing some filters
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
