'use client'

import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react'
import { useAuth } from './AuthContext'

export interface UserProfile {
  id: string
  name: string
  email: string
  phone: string
  company: string
  position: string
  address: string
  linkedin: string
  photo: string
  website?: string
  bio?: string
}

interface ProfileContextType {
  profile: UserProfile | null
  isLoading: boolean
  updateProfile: (profile: Partial<UserProfile>) => Promise<void>
  loadProfile: () => Promise<void>
  generateQRCode: () => string
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined)

export const useProfile = () => {
  const context = useContext(ProfileContext)
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider')
  }
  return context
}

interface ProfileProviderProps {
  children: ReactNode
}

const defaultProfile: UserProfile = {
  id: '',
  name: '',
  email: '',
  phone: '',
  company: '',
  position: '',
  address: '',
  linkedin: '',
  photo: '',
  website: '',
  bio: '',
}

export const ProfileProvider: React.FC<ProfileProviderProps> = ({ children }) => {
  const { isAuthenticated, user, getAccessToken } = useAuth()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const loadProfile = useCallback(async () => {
    if (!isAuthenticated || !user) return

    setIsLoading(true)
    try {
      // First, try to load from localStorage (offline cache)
      const cachedProfile = localStorage.getItem('userProfile')
      if (cachedProfile) {
        setProfile(JSON.parse(cachedProfile))
      }

      // Then try to fetch from API
      const token = await getAccessToken()
      if (token) {
        // Simulate API call - replace with actual API endpoint
        const response = await fetch('/api/profile', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (response.ok) {
          const profileData = await response.json()
          setProfile(profileData)
          localStorage.setItem('userProfile', JSON.stringify(profileData))
        } else {
          // If API fails, use user info from MSAL as fallback
          const fallbackProfile: UserProfile = {
            ...defaultProfile,
            id: user.localAccountId,
            name: user.name || '',
            email: user.username || '',
            photo: user.idTokenClaims?.picture || '',
          }
          setProfile(fallbackProfile)
          localStorage.setItem('userProfile', JSON.stringify(fallbackProfile))
        }
      }
    } catch (error) {
      console.error('Failed to load profile:', error)
      // Use cached profile or create from user info
      if (!profile && user) {
        const fallbackProfile: UserProfile = {
          ...defaultProfile,
          id: user.localAccountId,
          name: user.name || '',
          email: user.username || '',
        }
        setProfile(fallbackProfile)
      }
    } finally {
      setIsLoading(false)
    }
  }, [isAuthenticated, user, getAccessToken, profile])

  const updateProfile = useCallback(async (updates: Partial<UserProfile>) => {
    if (!profile) return

    setIsLoading(true)
    try {
      const updatedProfile = { ...profile, ...updates }
      
      // Save to localStorage immediately (offline support)
      localStorage.setItem('userProfile', JSON.stringify(updatedProfile))
      setProfile(updatedProfile)

      // Try to sync with API
      const token = await getAccessToken()
      if (token) {
        await fetch('/api/profile', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updatedProfile),
        })
      }
    } catch (error) {
      console.error('Failed to update profile:', error)
      // Profile is already updated locally, so we'll sync when online
    } finally {
      setIsLoading(false)
    }
  }, [profile, getAccessToken])

  const generateQRCode = useCallback((): string => {
    if (!profile) return ''

    const vCard = `BEGIN:VCARD
VERSION:3.0
FN:${profile.name}
ORG:${profile.company}
TITLE:${profile.position}
TEL:${profile.phone}
EMAIL:${profile.email}
ADR:;;${profile.address};;;;
URL:${profile.linkedin}
${profile.website ? `URL:${profile.website}` : ''}
${profile.bio ? `NOTE:${profile.bio}` : ''}
END:VCARD`

    return vCard
  }, [profile])

  useEffect(() => {
    if (isAuthenticated && user && !profile) {
      loadProfile()
    }
  }, [isAuthenticated, user, profile, loadProfile])

  const value: ProfileContextType = {
    profile,
    isLoading,
    updateProfile,
    loadProfile,
    generateQRCode,
  }

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
}
