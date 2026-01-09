"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Calendar, Mail, Phone, MapPin, User, Briefcase, Award, Clock, FileText } from 'lucide-react'
import { Staff } from '@/types/staff'

interface StaffProfileProps {
  staff: Staff
}

export function StaffProfile({ staff }: StaffProfileProps) {
  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-start space-x-6">
        <Avatar className="h-24 w-24">
          <AvatarImage src={staff.profilePhoto || "/placeholder.svg"} />
          <AvatarFallback className="text-lg">
            {staff.firstName[0]}{staff.lastName[0]}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900">
            {staff.firstName} {staff.middleName} {staff.lastName}
          </h2>
          <p className="text-gray-600 mt-1">{staff.rank} • {staff.gradeLevel}</p>
          <div className="flex items-center space-x-4 mt-3">
            <Badge variant="outline">{staff.staffId}</Badge>
            <Badge variant={staff.disposition === 'active' ? 'default' : 'secondary'}>
              {staff.disposition.replace('-', ' ').toUpperCase()}
            </Badge>
            <Badge variant="secondary">{staff.userCategory.toUpperCase()}</Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span>Personal Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Date of Birth</label>
                <p className="text-sm">{new Date(staff.dateOfBirth).toLocaleDateString()}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Gender</label>
                <p className="text-sm capitalize">{staff.gender}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Marital Status</label>
                <p className="text-sm capitalize">{staff.maritalStatus}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Nationality</label>
                <p className="text-sm">{staff.nationality}</p>
              </div>
            </div>
            <Separator />
            <div>
              <label className="text-sm font-medium text-gray-500">State of Origin</label>
              <p className="text-sm">{staff.stateOfOrigin}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Local Government</label>
              <p className="text-sm">{staff.localGovernment}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Address</label>
              <p className="text-sm">{staff.address}</p>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Mail className="h-5 w-5" />
              <span>Contact Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-3">
              <Mail className="h-4 w-4 text-gray-400" />
              <span className="text-sm">{staff.email}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="h-4 w-4 text-gray-400" />
              <span className="text-sm">{staff.phone}</span>
            </div>
            <Separator />
            <div>
              <label className="text-sm font-medium text-gray-500">Next of Kin</label>
              <div className="mt-2 space-y-2">
                <p className="text-sm font-medium">{staff.nextOfKin.name}</p>
                <p className="text-sm text-gray-600">{staff.nextOfKin.relationship}</p>
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{staff.nextOfKin.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{staff.nextOfKin.address}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Service Information */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Briefcase className="h-5 w-5" />
              <span>Service Information</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Date of Enlistment</label>
                <p className="text-sm">{new Date(staff.dateOfEnlistment).toLocaleDateString()}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Years of Service</label>
                <p className="text-sm">{staff.yearsOfService} years</p>
              </div>
            </div>
            <Separator />
            <div>
              <label className="text-sm font-medium text-gray-500">Current Posting</label>
              <div className="mt-2 space-y-1">
                <p className="text-sm font-medium">{staff.currentPosting.command}</p>
                <p className="text-sm text-gray-600">{staff.currentPosting.zone}</p>
                <p className="text-sm text-gray-600">{staff.currentPosting.department}</p>
                <p className="text-sm text-gray-600">{staff.currentPosting.position}</p>
                <p className="text-sm text-gray-500">
                  Posted: {new Date(staff.currentPosting.datePosted).toLocaleDateString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Performance & Leave */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Award className="h-5 w-5" />
              <span>Performance & Leave</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Performance Rating</label>
              <div className="mt-1">
                <Badge variant={
                  staff.performanceRating === 'excellent' ? 'default' :
                  staff.performanceRating === 'very-good' ? 'default' :
                  staff.performanceRating === 'good' ? 'secondary' :
                  staff.performanceRating === 'fair' ? 'outline' : 'destructive'
                }>
                  {staff.performanceRating.replace('-', ' ').toUpperCase()}
                </Badge>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Last Appraisal</label>
              <p className="text-sm">{new Date(staff.lastAppraisal).toLocaleDateString()}</p>
            </div>
            <Separator />
            <div>
              <label className="text-sm font-medium text-gray-500">Leave Balances</label>
              <div className="mt-2 space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Annual Leave</span>
                  <Badge variant="outline">{staff.annualLeaveBalance} days</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Sick Leave</span>
                  <Badge variant="outline">{staff.sickLeaveBalance} days</Badge>
                </div>
                {staff.maternityLeaveBalance && (
                  <div className="flex justify-between">
                    <span className="text-sm">Maternity Leave</span>
                    <Badge variant="outline">{staff.maternityLeaveBalance} days</Badge>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Disciplinary Records */}
      {staff.disciplinaryRecords.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Disciplinary Records</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {staff.disciplinaryRecords.map((record, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-sm">{record.offense}</p>
                      <p className="text-sm text-gray-600 mt-1">{record.punishment}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        Date: {new Date(record.date).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge variant={record.status === 'active' ? 'destructive' : 'secondary'}>
                      {record.status.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
