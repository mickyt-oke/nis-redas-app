import { Suspense } from 'react'
import { UserReportEntry } from '@/components/reports/user-report-entry'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

export default function UserNewReportPage() {
  return (
    <Suspense fallback={<LoadingSpinner text="Loading user report entry..." />}>
      <UserReportEntry />
    </Suspense>
  )
}
