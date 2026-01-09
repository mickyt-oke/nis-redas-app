"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { FileText, CheckCircle, XCircle, Upload, User, Clock } from 'lucide-react'

const recentActivities = [
  {
    id: 1,
    type: 'approval',
    user: 'Sarah Johnson',
    userRole: 'Approver',
    action: 'approved 15 passport applications',
    document: 'Batch #2024-001',
    timestamp: '2 minutes ago',
    icon: CheckCircle,
    iconColor: 'text-green-600',
    bgColor: 'bg-green-100'
  },
  {
    id: 2,
    type: 'upload',
    user: 'Mike Davis',
    userRole: 'User',
    action: 'uploaded new documents',
    document: 'Visa Application #VIS-2024-089',
    timestamp: '5 minutes ago',
    icon: Upload,
    iconColor: 'text-blue-600',
    bgColor: 'bg-blue-100'
  },
  {
    id: 3,
    type: 'rejection',
    user: 'John Smith',
    userRole: 'Vetter',
    action: 'rejected document for corrections',
    document: 'Passport #PAS-2024-156',
    timestamp: '12 minutes ago',
    icon: XCircle,
    iconColor: 'text-red-600',
    bgColor: 'bg-red-100'
  },
  {
    id: 4,
    type: 'review',
    user: 'Emily Brown',
    userRole: 'Vetter',
    action: 'completed review of',
    document: 'Renewal Batch #REN-2024-003',
    timestamp: '18 minutes ago',
    icon: FileText,
    iconColor: 'text-purple-600',
    bgColor: 'bg-purple-100'
  },
  {
    id: 5,
    type: 'user',
    user: 'Admin System',
    userRole: 'System',
    action: 'created new user account',
    document: 'jane.doe@immigration.gov.ng',
    timestamp: '25 minutes ago',
    icon: User,
    iconColor: 'text-gray-600',
    bgColor: 'bg-gray-100'
  },
  {
    id: 6,
    type: 'approval',
    user: 'David Wilson',
    userRole: 'Approver',
    action: 'approved visa applications',
    document: 'Batch #VIS-2024-012',
    timestamp: '32 minutes ago',
    icon: CheckCircle,
    iconColor: 'text-green-600',
    bgColor: 'bg-green-100'
  }
]

export default function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>
          Latest system activities and user actions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className={`p-2 rounded-full ${activity.bgColor}`}>
                <activity.icon className={`h-4 w-4 ${activity.iconColor}`} />
              </div>
              
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-sm">{activity.user}</span>
                    <Badge variant="outline" className="text-xs">
                      {activity.userRole}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-gray-500">
                    <Clock className="h-3 w-3" />
                    <span>{activity.timestamp}</span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600">
                  {activity.action} <span className="font-medium">{activity.document}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
