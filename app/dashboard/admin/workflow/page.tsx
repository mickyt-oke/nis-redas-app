import { Suspense } from 'react'
import { WorkflowManagement } from '@/components/workflow/workflow-management'
import { LoadingSpinner } from '@/components/ui/loading-spinner'

export default function WorkflowManagementPage() {
  return (
    <Suspense fallback={<LoadingSpinner text="Loading workflow management..." />}>
      <WorkflowManagement />
    </Suspense>
  )
}
