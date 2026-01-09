export interface Document {
  id: string
  title: string
  description?: string
  fileName: string
  fileType: string
  fileSize: number
  uploadDate: string
  lastModified: string
  category: string
  subcategory?: string
  confidentialityLevel: 'Public' | 'Internal' | 'Confidential' | 'Restricted'
  retentionPeriod: number
  expiryDate?: string
  tags: string[]
  referenceNumber?: string
  department: string
  uploadedBy: string
  status: 'Active' | 'Archived' | 'Deleted'
  ocrText?: string
  legalHold: boolean
  downloadUrl?: string
  thumbnailUrl?: string
}

export interface SearchFilters {
  query?: string
  category?: string
  subcategory?: string
  confidentialityLevel?: string
  department?: string
  fileType?: string
  status?: string
  dateFrom?: string
  dateTo?: string
  tags?: string[]
}

export interface UploadProgress {
  fileName: string
  progress: number
  status: 'uploading' | 'processing' | 'completed' | 'error'
  error?: string
}

export interface ArchiveStats {
  totalDocuments: number
  totalSize: number
  documentsThisMonth: number
  storageUsed: number
  storageLimit: number
  ocrQueueSize: number
  backupStatus: 'healthy' | 'warning' | 'error'
}
