import { redirect } from 'next/navigation'

export default function UserDashboardPage() {
  // Redirect to welcome page for module selection
  redirect('/dashboard/user/welcome')
}
