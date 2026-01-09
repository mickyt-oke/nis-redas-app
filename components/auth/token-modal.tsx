"use client"

import { useState } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Loader2, Shield, Key, AlertTriangle, CheckCircle } from 'lucide-react'
import { validateToken, storeAuthToken } from '@/lib/auth-service'

interface TokenModalProps {
  isOpen: boolean
  onClose: () => void
  module: 'reporting' | 'archiving'
  onSuccess: (permissions: string[]) => void
}

export function TokenModal({ isOpen, onClose, module, onSuccess }: TokenModalProps) {
  const [token, setToken] = useState('')
  const [isValidating, setIsValidating] = useState(false)
  const [error, setError] = useState('')
  const [showHelp, setShowHelp] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!token.trim()) {
      setError('Please enter your access token')
      return
    }

    setIsValidating(true)
    setError('')

    try {
      const result = await validateToken(token.trim(), module)
      
      if (result.isValid && result.permissions) {
        storeAuthToken(token.trim(), module, result.permissions)
        onSuccess(result.permissions)
        onClose()
        setToken('')
      } else {
        setError(result.error || 'Token validation failed')
      }
    } catch (err) {
      setError('Network error. Please try again.')
    } finally {
      setIsValidating(false)
    }
  }

  const handleClose = () => {
    setToken('')
    setError('')
    setShowHelp(false)
    onClose()
  }

  const getModuleInfo = () => {
    if (module === 'reporting') {
      return {
        title: 'Reporting Module Access',
        description: 'Enter your reporting module access token to continue',
        color: 'text-blue-600',
        bgColor: 'bg-blue-100',
        examples: ['REP-2024-001', 'REP-ADMIN-001']
      }
    } else {
      return {
        title: 'Archiving Module Access',
        description: 'Enter your archiving module access token to continue',
        color: 'text-green-600',
        bgColor: 'bg-green-100',
        examples: ['ARC-2024-001', 'ARC-ADMIN-001']
      }
    }
  }

  const moduleInfo = getModuleInfo()

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${moduleInfo.bgColor}`}>
              <Shield className={`h-6 w-6 ${moduleInfo.color}`} />
            </div>
            <div>
              <DialogTitle>{moduleInfo.title}</DialogTitle>
              <DialogDescription>{moduleInfo.description}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="token">Access Token</Label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                id="token"
                type="text"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder={`Enter your ${module} token`}
                className="pl-10 font-mono"
                disabled={isValidating}
              />
            </div>
          </div>

          {showHelp && (
            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-2">
                  <p className="font-medium">Sample tokens for testing:</p>
                  <div className="space-y-1">
                    {moduleInfo.examples.map((example, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <code className="text-xs bg-gray-100 px-2 py-1 rounded">{example}</code>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setToken(example)}
                          className="text-xs"
                        >
                          Use
                        </Button>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-gray-600 mt-2">
                    Universal token: <code className="bg-gray-100 px-1 rounded">UNI-ADMIN-001</code>
                  </p>
                </div>
              </AlertDescription>
            </Alert>
          )}

          <div className="flex items-center justify-between">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setShowHelp(!showHelp)}
            >
              {showHelp ? 'Hide' : 'Show'} Sample Tokens
            </Button>
            <Badge variant="outline" className="text-xs">
              {module.toUpperCase()} MODULE
            </Badge>
          </div>

          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isValidating}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isValidating || !token.trim()}
              className="flex-1"
            >
              {isValidating ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Validating...
                </>
              ) : (
                'Authenticate'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
