import { Suspense } from 'react'
import { UserList } from '@/components/user-management/user-list'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

export default function UserManagementPage() {
  return (
    <Suspense fallback={<LoadingSpinner text="Loading user management..." />}>
      <UserList />
    </Suspense>
  )
}
