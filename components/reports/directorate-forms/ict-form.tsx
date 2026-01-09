"use client"

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useEffect, useState } from 'react'

interface DirectorateFormProps {
  data: any;
  onDataChange: (data: any) => void;
}

export function IctReportForm({ data, onDataChange }: DirectorateFormProps) {
  const [localData, setLocalData] = useState(data || {
    systemsOnline: '',
    ticketsResolved: '',
    cyberIncidents: '',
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
          <Label htmlFor="systemsOnline">Systems Online (%)</Label>
          <Input id="systemsOnline" type="number" value={localData.systemsOnline} onChange={handleChange} placeholder="0" max={100} min={0} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="ticketsResolved">Tickets Resolved</Label>
          <Input id="ticketsResolved" type="number" value={localData.ticketsResolved} onChange={handleChange} placeholder="0" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="cyberIncidents">Cyber Incidents</Label>
          <Input id="cyberIncidents" type="number" value={localData.cyberIncidents} onChange={handleChange} placeholder="0" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea id="notes" value={localData.notes} onChange={handleChange} placeholder="Any specific observations for ICT..." rows={3} />
      </div>
    </div>
  )
}
