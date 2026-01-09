"use client"

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useEffect, useState } from 'react'

interface DirectorateFormProps {
  data: any;
  onDataChange: (data: any) => void;
}

export function VisaReportForm({ data, onDataChange }: DirectorateFormProps) {
  const [localData, setLocalData] = useState(data || {
    totalApplications: '',
    approvedVisas: '',
    rejectedVisas: '',
    visaType: '',
    notes: ''
  })

  // Initialize form data from props only once or when data prop changes
  useEffect(() => {
    if (data) {
      setLocalData(data)
    }
  }, [data])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    const updatedData = { ...localData, [id]: value }
    setLocalData(updatedData)
    onDataChange(updatedData)
  }

  const handleSelectChange = (id: string, value: string) => {
    const updatedData = { ...localData, [id]: value }
    setLocalData(updatedData)
    onDataChange(updatedData)
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="totalApplications">Total Visa Applications</Label>
          <Input id="totalApplications" type="number" value={localData.totalApplications} onChange={handleChange} placeholder="0" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="approvedVisas">Approved Visas</Label>
          <Input id="approvedVisas" type="number" value={localData.approvedVisas} onChange={handleChange} placeholder="0" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="rejectedVisas">Rejected Visas</Label>
          <Input id="rejectedVisas" type="number" value={localData.rejectedVisas} onChange={handleChange} placeholder="0" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="visaType">Most Common Visa Type</Label>
        <Select value={localData.visaType} onValueChange={(val) => handleSelectChange('visaType', val)}>
          <SelectTrigger>
            <SelectValue placeholder="Select type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="tourist">Tourist</SelectItem>
            <SelectItem value="business">Business</SelectItem>
            <SelectItem value="student">Student</SelectItem>
            <SelectItem value="work">Work</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea id="notes" value={localData.notes} onChange={handleChange} placeholder="Any specific observations for visas..." rows={3} />
      </div>
    </div>
  )
}
