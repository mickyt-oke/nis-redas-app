"use client"

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useEffect, useState } from 'react'

interface DirectorateFormProps {
  data: any;
  onDataChange: (data: any) => void;
}

export function MigrationReportForm({ data, onDataChange }: DirectorateFormProps) {
  const [localData, setLocalData] = useState(data || {
    migrantsRegistered: '',
    deportations: '',
    repatriations: '',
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
          <Label htmlFor="migrantsRegistered">Migrants Registered</Label>
          <Input id="migrantsRegistered" type="number" value={localData.migrantsRegistered} onChange={handleChange} placeholder="0" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="deportations">Deportations</Label>
          <Input id="deportations" type="number" value={localData.deportations} onChange={handleChange} placeholder="0" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="repatriations">Repatriations</Label>
          <Input id="repatriations" type="number" value={localData.repatriations} onChange={handleChange} placeholder="0" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea id="notes" value={localData.notes} onChange={handleChange} placeholder="Any specific observations for migration..." rows={3} />
      </div>
    </div>
  )
}
