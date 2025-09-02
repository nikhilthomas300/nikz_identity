'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '@/contexts/AuthContext'
import { useProfile, UserProfile } from '@/contexts/ProfileContext'
import { FiUser, FiMail, FiPhone, FiBuilding2, FiMapPin, FiLinkedin, FiGlobe, FiSave, FiLock } from 'react-icons/fi'

const EditProfile: React.FC = () => {
  const { isAuthenticated } = useAuth()
  const { profile, updateProfile, isLoading } = useProfile()
  const [formData, setFormData] = useState<Partial<UserProfile>>({})
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (profile) {
      setFormData(profile)
    }
  }, [profile])

  const handleInputChange = (field: keyof UserProfile, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSave = async () => {
    if (!isAuthenticated) return
    
    setIsSaving(true)
    try {
      await updateProfile(formData)
    } catch (error) {
      console.error('Failed to save profile:', error)
    } finally {
      setIsSaving(false)
    }
  }

  const inputFields = [
    { key: 'name' as keyof UserProfile, label: 'Full Name', icon: FiUser, type: 'text', required: true },
    { key: 'email' as keyof UserProfile, label: 'Email', icon: FiMail, type: 'email', required: true },
    { key: 'phone' as keyof UserProfile, label: 'Phone Number', icon: FiPhone, type: 'tel' },
    { key: 'company' as keyof UserProfile, label: 'Company', icon: FiBuilding2, type: 'text' },
    { key: 'position' as keyof UserProfile, label: 'Position', icon: FiUser, type: 'text' },
    { key: 'address' as keyof UserProfile, label: 'Address', icon: FiMapPin, type: 'text' },
    { key: 'linkedin' as keyof UserProfile, label: 'LinkedIn URL', icon: FiLinkedin, type: 'url' },
    { key: 'website' as keyof UserProfile, label: 'Website', icon: FiGlobe, type: 'url' },
  ]

  if (!isAuthenticated) {
    return (
      <div className="glass rounded-3xl p-8 backdrop-blur-xl border border-white/20 text-center">
        <FiLock className="w-12 h-12 text-white/40 mx-auto mb-4" />
        <h3 className="text-white font-semibold text-lg mb-2">Authentication Required</h3>
        <p className="text-white/70 text-sm">Please sign in to edit your profile</p>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="text-center">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-white text-2xl font-bold mb-2"
        >
          Edit Profile
        </motion.h2>
        <p className="text-white/70 text-sm">Update your digital business card</p>
      </div>

      {/* Form */}
      <div className="glass rounded-3xl p-6 backdrop-blur-xl border border-white/20">
        <div className="space-y-5">
          {/* Profile Photo */}
          <div className="text-center mb-6">
            <div className="relative inline-block">
              {formData.photo ? (
                <img
                  src={formData.photo}
                  alt="Profile"
                  className="w-20 h-20 rounded-full object-cover border-2 border-white/30"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center">
                  <FiUser className="w-8 h-8 text-white" />
                </div>
              )}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute -bottom-2 -right-2 w-8 h-8 bg-white text-primary-600 rounded-full flex items-center justify-center shadow-lg"
              >
                <FiUser className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {/* Input Fields */}
          {inputFields.map((field, index) => {
            const IconComponent = field.icon
            return (
              <motion.div
                key={field.key}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="space-y-2"
              >
                <label className="flex items-center space-x-2 text-white/80 text-sm font-medium">
                  <IconComponent className="w-4 h-4" />
                  <span>{field.label}</span>
                  {field.required && <span className="text-red-400">*</span>}
                </label>
                <div className="relative">
                  <input
                    type={field.type}
                    value={formData[field.key] || ''}
                    onChange={(e) => handleInputChange(field.key, e.target.value)}
                    required={field.required}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-2xl
                             text-white placeholder-white/50 focus:bg-white/15 focus:border-white/40
                             focus:outline-none transition-all duration-200 backdrop-blur-sm"
                    placeholder={`Enter your ${field.label.toLowerCase()}`}
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity pointer-events-none"></div>
                </div>
              </motion.div>
            )
          })}

          {/* Bio Field */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: inputFields.length * 0.1 }}
            className="space-y-2"
          >
            <label className="flex items-center space-x-2 text-white/80 text-sm font-medium">
              <FiUser className="w-4 h-4" />
              <span>Bio</span>
            </label>
            <textarea
              value={formData.bio || ''}
              onChange={(e) => handleInputChange('bio', e.target.value)}
              rows={3}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-2xl
                       text-white placeholder-white/50 focus:bg-white/15 focus:border-white/40
                       focus:outline-none transition-all duration-200 backdrop-blur-sm resize-none"
              placeholder="Tell people about yourself..."
            />
          </motion.div>
        </div>
      </div>

      {/* Save Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleSave}
        disabled={isSaving || isLoading}
        className="w-full bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold py-4 px-6 rounded-2xl
                 hover:from-primary-600 hover:to-accent-600 transition-all duration-300 flex items-center justify-center
                 space-x-3 shadow-lg disabled:opacity-50 btn-hover"
      >
        {isSaving ? (
          <div className="loading-spinner"></div>
        ) : (
          <>
            <FiSave className="w-5 h-5" />
            <span>Save Changes</span>
          </>
        )}
      </motion.button>

      {/* Security Notice */}
      <div className="glass rounded-2xl p-4 backdrop-blur-xl border border-white/20">
        <div className="flex items-start space-x-3">
          <FiLock className="w-5 h-5 text-white/60 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="text-white font-medium text-sm mb-1">Secure & Private</h4>
            <p className="text-white/70 text-xs leading-relaxed">
              Your data is encrypted and stored securely. Changes are synced across all your devices.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default EditProfile
