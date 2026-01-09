import { Suspense } from 'react'
import { NewReportEntry } from '@/components/reports/new-report-entry'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

export default function NewReportPage() {
  return (
    <Suspense fallback={<LoadingSpinner text="Loading report form..." />}>
      <NewReportEntry />
    </Suspense>
  )
}
