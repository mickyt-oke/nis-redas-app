"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Award, TrendingUp, TrendingDown, AlertTriangle, User, Calendar, FileText } from 'lucide-react'
import { PerformanceRecord } from '@/types/staff'

interface PerformanceDetailsProps {
  record: PerformanceRecord
}

export function PerformanceDetails({ record }: PerformanceDetailsProps) {
  const getRatingBadge = (rating: PerformanceRecord['rating']) => {
    const variants = {
      excellent: 'default',
      'very-good': 'default',
      good: 'secondary',
      fair: 'outline',
      poor: 'destructive',
    } as const
    const icons = {
      excellent: Award,
      'very-good': TrendingUp,
      good: TrendingUp,
      fair: AlertTriangle,
      poor: TrendingDown,
    }
    const Icon = icons[rating]
    return (
      <Badge variant={variants[rating]} className="flex items-center space-x-2 text-lg px-4 py-2">
        <Icon className="h-5 w-5" />
        <span>{rating.replace('-', ' ').toUpperCase()}</span>
      </Badge>
    )
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 80) return 'text-blue-600'
    if (score >= 70) return 'text-yellow-600'
    if (score >= 60) return 'text-orange-600'
    return 'text-red-600'
  }

  const getProgressColor = (score: number) => {
    if (score >= 90) return 'bg-green-500'
    if (score >= 80) return 'bg-blue-500'
    if (score >= 70) return 'bg-yellow-500'
    if (score >= 60) return 'bg-orange-500'
    return 'bg-red-500'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{record.period}</h2>
          <p className="text-gray-600 mt-1">Staff ID: {record.staffId}</p>
          <div className="flex items-center space-x-4 mt-3">
            {getRatingBadge(record.rating)}
            <Badge variant="outline" className="text-lg px-4 py-2">
              <span className={`font-bold ${getScoreColor(record.overallScore)}`}>
                {record.overallScore}%
              </span>
            </Badge>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Reviewed by</p>
          <p className="font-medium">{record.reviewerName}</p>
          <p className="text-sm text-gray-500">{new Date(record.reviewDate).toLocaleDateString()}</p>
        </div>
      </div>

      {/* Objectives */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Performance Objectives</span>
          </CardTitle>
          <CardDescription>Detailed breakdown of performance objectives and achievements</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {record.objectives.map((objective, index) => (
            <div key={index} className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-lg">Objective {index + 1}</h4>
                <Badge className={`${getScoreColor(objective.score)} bg-transparent border`}>
                  {objective.score}%
                </Badge>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Objective</label>
                  <p className="text-sm mt-1">{objective.objective}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Target</label>
                  <p className="text-sm mt-1">{objective.target}</p>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Achievement</label>
                <p className="text-sm mt-1">{objective.achievement}</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Performance Score</span>
                  <span className={`font-medium ${getScoreColor(objective.score)}`}>
                    {objective.score}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getProgressColor(objective.score)}`}
                    style={{ width: `${objective.score}%` }}
                  ></div>
                </div>
              </div>
              
              {index < record.objectives.length - 1 && <Separator />}
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strengths */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-green-700">
              <TrendingUp className="h-5 w-5" />
              <span>Strengths</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {record.strengths.map((strength, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm">{strength}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Areas for Improvement */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-orange-700">
              <AlertTriangle className="h-5 w-5" />
              <span>Areas for Improvement</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {record.areasForImprovement.map((area, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-sm">{area}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Training Needs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-blue-700">
            <Award className="h-5 w-5" />
            <span>Training Needs</span>
          </CardTitle>
          <CardDescription>Recommended training and development programs</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {record.trainingNeeds.map((need, index) => (
              <Badge key={index} variant="outline" className="justify-start p-3 h-auto">
                {need}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Comments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span>Supervisor Comments</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed">{record.supervisorComments}</p>
          </CardContent>
        </Card>

        {record.staffComments && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>Staff Comments</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{record.staffComments}</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Summary */}
      <Card className="border-2 border-gray-200">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="h-5 w-5" />
            <span>Performance Summary</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className={`text-3xl font-bold ${getScoreColor(record.overallScore)}`}>
                {record.overallScore}%
              </div>
              <p className="text-sm text-gray-600 mt-1">Overall Score</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                {record.strengths.length}
              </div>
              <p className="text-sm text-gray-600 mt-1">Strengths Identified</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">
                {record.trainingNeeds.length}
              </div>
              <p className="text-sm text-gray-600 mt-1">Training Needs</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
