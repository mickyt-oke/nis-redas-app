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

export function BorderManagementReportForm({ data, onDataChange }: DirectorateFormProps) {
  const [localData, setLocalData] = useState(data || {
    entries: '',
    exits: '',
    interceptions: '',
    borderPost: '',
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
          <Label htmlFor="entries">Total Entries</Label>
          <Input id="entries" type="number" value={localData.entries} onChange={handleChange} placeholder="0" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="exits">Total Exits</Label>
          <Input id="exits" type="number" value={localData.exits} onChange={handleChange} placeholder="0" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="interceptions">Interceptions</Label>
          <Input id="interceptions" type="number" value={localData.interceptions} onChange={handleChange} placeholder="0" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="borderPost">Key Border Post</Label>
        <Select value={localData.borderPost} onValueChange={(val) => handleSelectChange('borderPost', val)}>
          <SelectTrigger>
            <SelectValue placeholder="Select post" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="murtala-muhammed">Murtala Muhammed Int. Airport</SelectItem>
            <SelectItem value="nnamdi-azikiwe">Nnamdi Azikiwe Int. Airport</SelectItem>
            <SelectItem value="seaport-lagos">Lagos Seaport</SelectItem>
            <SelectItem value="idi-iroko">Idi Iroko Border</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea id="notes" value={localData.notes} onChange={handleChange} placeholder="Any specific observations for border management..." rows={3} />
      </div>
    </div>
  )
}
