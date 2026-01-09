"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DialogFooter } from '@/components/ui/dialog'
import { User } from '@/types/user'

interface UserFormProps {
  user?: User | null;
  onSave: (user: Omit<User, 'id' | 'createdAt' | 'status'>) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function UserForm({ user, onSave, onCancel, isLoading }: UserFormProps) {
  const [formData, setFormData] = useState<Omit<User, 'id' | 'createdAt' | 'status'>>({
    firstName: '',
    lastName: '',
    email: '',
    staffId: '',
    department: '',
    location: '',
    role: 'user', // Default role
  })

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        staffId: user.staffId,
        department: user.department,
        location: user.location,
        role: user.role,
      })
    } else {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        staffId: '',
        department: '',
        location: '',
        role: 'user',
      })
    }
  }, [user])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData(prev => ({ ...prev, [id]: value }))
  }

  const handleSelectChange = (id: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input id="firstName" value={formData.firstName} onChange={handleChange} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input id="lastName" value={formData.lastName} onChange={handleChange} required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" value={formData.email} onChange={handleChange} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="staffId">Staff ID</Label>
        <Input id="staffId" value={formData.staffId} onChange={handleChange} required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="department">Department</Label>
        <Select value={formData.department} onValueChange={(val) => handleSelectChange('department', val)} required>
          <SelectTrigger>
            <SelectValue placeholder="Select department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="passport">Passport Division</SelectItem>
            <SelectItem value="visa">Visa Division</SelectItem>
            <SelectItem value="border">Border Control</SelectItem>
            <SelectItem value="admin">Administration</SelectItem>
            <SelectItem value="it">IT Department</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="location">Location</Label>
        <Select value={formData.location} onValueChange={(val) => handleSelectChange('location', val)} required>
          <SelectTrigger>
            <SelectValue placeholder="Select location" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="abuja">Abuja HQ</SelectItem>
            <SelectItem value="lagos">Lagos State Command</SelectItem>
            <SelectItem value="kano">Kano State Command</SelectItem>
            <SelectItem value="portharcourt">Port Harcourt Command</SelectItem>
            <SelectItem value="enugu">Enugu State Command</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="role">Role</Label>
        <Select value={formData.role} onValueChange={(val) => handleSelectChange('role', val as User['role'])} required>
          <SelectTrigger>
            <SelectValue placeholder="Select role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="approver">Approver</SelectItem>
            <SelectItem value="vetter">Vetter</SelectItem>
            <SelectItem value="user">User</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <DialogFooter className="pt-4">
        <Button variant="outline" onClick={onCancel} type="button">
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (user ? 'Saving...' : 'Adding...') : (user ? 'Save Changes' : 'Add User')}
        </Button>
      </DialogFooter>
    </form>
  )
}
