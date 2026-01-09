import { Suspense } from 'react'
import { AdminDashboard } from '@/components/dashboard/admin-dashboard'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<LoadingSpinner text="Loading admin dashboard..." />}>
      <AdminDashboard />
    </Suspense>
  )
}
