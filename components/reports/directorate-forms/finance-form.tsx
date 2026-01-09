"use client"

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useEffect, useState } from 'react'

interface DirectorateFormProps {
  data: any;
  onDataChange: (data: any) => void;
}

export function FinanceReportForm({ data, onDataChange }: DirectorateFormProps) {
  const [localData, setLocalData] = useState(data || {
    revenueGenerated: '',
    expenditure: '',
    budgetUtilization: '',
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
          <Label htmlFor="revenueGenerated">Revenue Generated (NGN)</Label>
          <Input id="revenueGenerated" type="number" value={localData.revenueGenerated} onChange={handleChange} placeholder="0.00" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="expenditure">Total Expenditure (NGN)</Label>
          <Input id="expenditure" type="number" value={localData.expenditure} onChange={handleChange} placeholder="0.00" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="budgetUtilization">Budget Utilization (%)</Label>
          <Input id="budgetUtilization" type="number" value={localData.budgetUtilization} onChange={handleChange} placeholder="0" max={100} min={0} />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea id="notes" value={localData.notes} onChange={handleChange} placeholder="Any specific observations for Finance..." rows={3} />
      </div>
    </div>
  )
}
