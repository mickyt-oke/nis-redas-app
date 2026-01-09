export interface AuthToken {
  token: string
  module: 'reporting' | 'archiving'
  expiresAt: Date
  permissions: string[]
}

export interface TokenValidationResult {
  isValid: boolean
  module?: 'reporting' | 'archiving'
  permissions?: string[]
  error?: string
}

// Mock token validation - in real app, this would call an API
export const validateToken = async (token: string, module: 'reporting' | 'archiving'): Promise<TokenValidationResult> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000))

  // Mock token validation logic
  const mockTokens = {
    // Reporting module tokens
    'REP-2024-001': { module: 'reporting', permissions: ['read', 'write', 'submit'] },
    'REP-2024-002': { module: 'reporting', permissions: ['read', 'write'] },
    'REP-ADMIN-001': { module: 'reporting', permissions: ['read', 'write', 'submit', 'admin'] },
    
    // Archiving module tokens
    'ARC-2024-001': { module: 'archiving', permissions: ['read', 'upload', 'download'] },
    'ARC-2024-002': { module: 'archiving', permissions: ['read', 'upload'] },
    'ARC-ADMIN-001': { module: 'archiving', permissions: ['read', 'upload', 'download', 'delete', 'admin'] },
    
    // Universal tokens (access to both modules)
    'UNI-ADMIN-001': { module: 'both', permissions: ['read', 'write', 'submit', 'upload', 'download', 'delete', 'admin'] },
  }

  const tokenData = mockTokens[token as keyof typeof mockTokens]

  if (!tokenData) {
    return {
      isValid: false,
      error: 'Invalid token. Please check your token and try again.'
    }
  }

  if (tokenData.module !== module && tokenData.module !== 'both') {
    return {
      isValid: false,
      error: `This token is not valid for the ${module} module. Please use a ${module} module token.`
    }
  }

  return {
    isValid: true,
    module: module,
    permissions: tokenData.permissions
  }
}

export const storeAuthToken = (token: string, module: 'reporting' | 'archiving', permissions: string[]) => {
  const authData = {
    token,
    module,
    permissions,
    expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000) // 8 hours
  }
  
  localStorage.setItem('nis_auth_token', JSON.stringify(authData))
}

export const getStoredAuthToken = (): AuthToken | null => {
  try {
    const stored = localStorage.getItem('nis_auth_token')
    if (!stored) return null
    
    const authData = JSON.parse(stored)
    const expiresAt = new Date(authData.expiresAt)
    
    if (expiresAt < new Date()) {
      localStorage.removeItem('nis_auth_token')
      return null
    }
    
    return authData
  } catch {
    return null
  }
}

export const clearAuthToken = () => {
  localStorage.removeItem('nis_auth_token')
}
