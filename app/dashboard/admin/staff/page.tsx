import { Suspense } from 'react'
import { StaffManagement } from '@/components/staff/staff-management'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

export default function StaffManagementPage() {
  return (
    <Suspense fallback={<LoadingSpinner text="Loading staff management..." />}>
      <StaffManagement />
    </Suspense>
  )
}
