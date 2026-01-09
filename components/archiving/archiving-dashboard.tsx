"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DocumentUploadForm } from './document-upload-form'
import { AdvancedSearch } from './advanced-search'
import { RecentDocuments } from './recent-documents'
import { ArchiveAnalytics } from './archive-analytics'
import { Upload, Search, FileText, BarChart3 } from 'lucide-react'

export function ArchivingDashboard() {
  const [activeTab, setActiveTab] = useState('upload')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Document Archiving</h1>
        <p className="text-muted-foreground">
          Upload, search, and manage archived documents
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="upload" className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Upload
          </TabsTrigger>
          <TabsTrigger value="search" className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            Search
          </TabsTrigger>
          <TabsTrigger value="documents" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Documents
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Document Upload</CardTitle>
              <CardDescription>
                Upload new documents to the archive system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DocumentUploadForm />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="search" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Advanced Search</CardTitle>
              <CardDescription>
                Search through archived documents with advanced filters
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AdvancedSearch />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <RecentDocuments />
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <ArchiveAnalytics />
        </TabsContent>
      </Tabs>
    </div>
  )
}
