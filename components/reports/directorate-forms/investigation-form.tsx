"use client"

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useEffect, useState } from 'react'

interface DirectorateFormProps {
  data: any;
  onDataChange: (data: any) => void;
}

export function InvestigationReportForm({ data, onDataChange }: DirectorateFormProps) {
  const [localData, setLocalData] = useState(data || {
    casesOpened: '',
    casesClosed: '',
    arrestsMade: '',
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

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="casesOpened">Cases Opened</Label>
          <Input id="casesOpened" type="number" value={localData.casesOpened} onChange={handleChange} placeholder="0" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="casesClosed">Cases Closed</Label>
          <Input id="casesClosed" type="number" value={localData.casesClosed} onChange={handleChange} placeholder="0" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="arrestsMade">Arrests Made</Label>
          <Input id="arrestsMade" type="number" value={localData.arrestsMade} onChange={handleChange} placeholder="0" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea id="notes" value={localData.notes} onChange={handleChange} placeholder="Any specific observations for investigations..." rows={3} />
      </div>
    </div>
  )
}
