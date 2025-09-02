'use client'

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import { useMsal } from '@azure/msal-react'
import { loginRequest } from '@/lib/authConfig'
import { InteractionRequiredAuthError } from '@azure/msal-browser'

interface AuthContextType {
  isAuthenticated: boolean
  isLoading: boolean
  user: any
  login: () => Promise<void>
  logout: () => void
  initializeAuth: () => void
  getAccessToken: () => Promise<string | null>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const { instance, accounts, inProgress } = useMsal()
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState(null)

  const isAuthenticated = accounts.length > 0

  const initializeAuth = useCallback(() => {
    if (accounts.length > 0) {
      setUser(accounts[0])
    }
    setIsLoading(false)
  }, [accounts])

  const login = useCallback(async () => {
    setIsLoading(true)
    try {
      const response = await instance.loginPopup(loginRequest)
      setUser(response.account)
    } catch (error) {
      console.error('Login failed:', error)
    } finally {
      setIsLoading(false)
    }
  }, [instance])

  const logout = useCallback(() => {
    instance.logoutPopup()
    setUser(null)
  }, [instance])

  const getAccessToken = useCallback(async (): Promise<string | null> => {
    if (!accounts[0]) return null

    try {
      const response = await instance.acquireTokenSilent({
        ...loginRequest,
        account: accounts[0],
      })
      return response.accessToken
    } catch (error) {
      if (error instanceof InteractionRequiredAuthError) {
        try {
          const response = await instance.acquireTokenPopup(loginRequest)
          return response.accessToken
        } catch (popupError) {
          console.error('Token acquisition failed:', popupError)
          return null
        }
      }
      console.error('Token acquisition failed:', error)
      return null
    }
  }, [instance, accounts])

  const value: AuthContextType = {
    isAuthenticated,
    isLoading: isLoading || inProgress !== 'none',
    user,
    login,
    logout,
    initializeAuth,
    getAccessToken,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
