'use client'

import React, { useState } from 'react'
import { FiUser, FiCode, FiEdit3, FiMail, FiPhone, FiMapPin, FiLinkedin, FiHome, FiDownload, FiShare2 } from 'react-icons/fi'

interface UserProfile {
  id: string
  name: string
  email: string
  phone: string
  company: string
  position: string
  address: string
  linkedin: string
  photo: string
}

const mockProfile: UserProfile = {
  id: 'demo-user',
  name: 'Nikhil Thomas',
  email: 'nikhil@nikhilthomas.dev',
  phone: '+1 (555) 123-4567',
  company: 'NikZ Technologies',
  position: 'Software Engineer',
  address: '123 Tech Street, Silicon Valley, CA',
  linkedin: 'https://linkedin.com/in/nikhilthomas',
  photo: '',
}

type Tab = 'profile' | 'qr' | 'edit'

const SimpleDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('profile')
  const [profile, setProfile] = useState<UserProfile>(mockProfile)

  const tabs = [
    { id: 'profile' as Tab, label: 'Profile', icon: FiUser },
    { id: 'qr' as Tab, label: 'QR Code', icon: FiCode },
    { id: 'edit' as Tab, label: 'Edit', icon: FiEdit3 },
  ]

  const ProfileCard = () => {
    const contactItems = [
      { icon: FiMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
      { icon: FiPhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
      { icon: FiHome, label: 'Company', value: profile.company },
      { icon: FiMapPin, label: 'Address', value: profile.address },
      { icon: FiLinkedin, label: 'LinkedIn', value: profile.linkedin, href: profile.linkedin },
    ]

    return (
      <div className="space-y-4">
        {/* Main profile card */}
        <div className="glass rounded-3xl p-6 backdrop-blur-xl border border-white/20">
          {/* Header with photo and name */}
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center">
              <span className="text-white text-xl font-bold">
                {profile.name.charAt(0).toUpperCase()}
              </span>
            </div>
            
            <div className="flex-1">
              <h2 className="text-white text-xl font-bold">{profile.name}</h2>
              {profile.position && (
                <p className="text-white/80 text-sm">{profile.position}</p>
              )}
              <div className="flex items-center mt-1">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                <span className="text-white/60 text-xs">Active</span>
              </div>
            </div>
          </div>

          {/* Contact information */}
          <div className="space-y-3">
            {contactItems.map((item, index) => {
              if (!item.value) return null
              
              const IconComponent = item.icon
              const content = (
                <div
                  key={index}
                  className="flex items-center space-x-3 p-3 rounded-2xl bg-white/10 hover:bg-white/15 transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
                    <IconComponent className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white/60 text-xs uppercase tracking-wide font-medium">
                      {item.label}
                    </p>
                    <p className="text-white text-sm truncate">{item.value}</p>
                  </div>
                </div>
              )

              return item.href ? (
                <a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:scale-102 transition-transform"
                >
                  {content}
                </a>
              ) : (
                content
              )
            })}
          </div>
        </div>

        {/* Stats card */}
        <div className="glass rounded-3xl p-6 backdrop-blur-xl border border-white/20">
          <h3 className="text-white font-semibold mb-4">Profile Stats</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">127</div>
              <div className="text-white/60 text-xs">Profile Views</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">43</div>
              <div className="text-white/60 text-xs">QR Scans</div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const QRCodeScreen = () => {
    return (
      <div className="space-y-6">
        {/* QR Code Card */}
        <div className="glass rounded-3xl p-8 backdrop-blur-xl border border-white/20 text-center">
          <h2 className="text-white text-xl font-bold mb-2">Your QR Code</h2>
          <p className="text-white/70 text-sm mb-6">
            Share your digital business card instantly
          </p>

          {/* QR Code Display */}
          <div className="relative inline-block mb-6">
            <div className="w-64 h-64 bg-white rounded-3xl p-4 shadow-2xl flex items-center justify-center">
              <div className="text-6xl">📱</div>
            </div>
          </div>

          {/* Profile info */}
          <div className="text-center mb-6">
            <h3 className="text-white font-semibold text-lg">{profile.name}</h3>
            {profile.position && profile.company && (
              <p className="text-white/70 text-sm">
                {profile.position} at {profile.company}
              </p>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="grid grid-cols-1 gap-3">
          <button className="w-full bg-white text-blue-600 font-semibold py-4 px-6 rounded-2xl hover:bg-white/90 transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg">
            <FiDownload className="w-5 h-5" />
            <span>Download QR Code</span>
          </button>

          <button className="w-full bg-white/20 text-white font-semibold py-4 px-6 rounded-2xl hover:bg-white/30 transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg backdrop-blur-sm">
            <FiShare2 className="w-5 h-5" />
            <span>Share QR Code</span>
          </button>

          <button className="w-full bg-gradient-to-r from-purple-500 to-green-500 text-white font-semibold py-4 px-6 rounded-2xl hover:from-purple-600 hover:to-green-600 transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg">
            <FiUser className="w-5 h-5" />
            <span>Save Contact</span>
          </button>
        </div>

        {/* Instructions */}
        <div className="glass rounded-2xl p-4 backdrop-blur-xl border border-white/20">
          <h4 className="text-white font-medium text-sm mb-2">How to use:</h4>
          <div className="space-y-1 text-white/70 text-xs">
            <p>• Open camera app on any phone</p>
            <p>• Point at QR code to scan</p>
            <p>• Tap notification to save contact</p>
          </div>
        </div>
      </div>
    )
  }

  const EditProfile = () => {
    const inputFields = [
      { key: 'name' as keyof UserProfile, label: 'Full Name', icon: FiUser, type: 'text' },
      { key: 'email' as keyof UserProfile, label: 'Email', icon: FiMail, type: 'email' },
      { key: 'phone' as keyof UserProfile, label: 'Phone Number', icon: FiPhone, type: 'tel' },
      { key: 'company' as keyof UserProfile, label: 'Company', icon: FiHome, type: 'text' },
      { key: 'position' as keyof UserProfile, label: 'Position', icon: FiUser, type: 'text' },
      { key: 'address' as keyof UserProfile, label: 'Address', icon: FiMapPin, type: 'text' },
      { key: 'linkedin' as keyof UserProfile, label: 'LinkedIn URL', icon: FiLinkedin, type: 'url' },
    ]

    const handleInputChange = (field: keyof UserProfile, value: string) => {
      setProfile(prev => ({ ...prev, [field]: value }))
    }

    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-white text-2xl font-bold mb-2">Edit Profile</h2>
          <p className="text-white/70 text-sm">Update your digital business card</p>
        </div>

        {/* Form */}
        <div className="glass rounded-3xl p-6 backdrop-blur-xl border border-white/20">
          <div className="space-y-5">
            {/* Profile Photo */}
            <div className="text-center mb-6">
              <div className="relative inline-block">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center">
                  <FiUser className="w-8 h-8 text-white" />
                </div>
                <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-white text-blue-600 rounded-full flex items-center justify-center shadow-lg">
                  <FiUser className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Input Fields */}
            {inputFields.map((field, index) => {
              const IconComponent = field.icon
              return (
                <div key={field.key} className="space-y-2">
                  <label className="flex items-center space-x-2 text-white/80 text-sm font-medium">
                    <IconComponent className="w-4 h-4" />
                    <span>{field.label}</span>
                  </label>
                  <div className="relative">
                    <input
                      type={field.type}
                      value={profile[field.key] as string || ''}
                      onChange={(e) => handleInputChange(field.key, e.target.value)}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:bg-white/15 focus:border-white/40 focus:outline-none transition-all duration-200 backdrop-blur-sm"
                      placeholder={`Enter your ${field.label.toLowerCase()}`}
                    />
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity pointer-events-none"></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Save Button */}
        <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold py-4 px-6 rounded-2xl hover:from-blue-600 hover:to-purple-600 transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg">
          <span>Save Changes</span>
        </button>
      </div>
    )
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileCard />
      case 'qr':
        return <QRCodeScreen />
      case 'edit':
        return <EditProfile />
      default:
        return <ProfileCard />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-green-500 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 p-4 pt-8">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <FiUser className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white font-semibold text-lg">
                {profile.name}
              </h1>
              <p className="text-white/70 text-sm">Digital Identity</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 px-4 pb-24">
        <div className="max-w-md mx-auto">
          <div className="transition-opacity duration-300">
            {renderContent()}
          </div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 p-4">
        <div className="max-w-md mx-auto">
          <div className="glass rounded-3xl p-2 backdrop-blur-xl border border-white/20 shadow-2xl">
            <div className="flex items-center justify-around">
              {tabs.map((tab) => {
                const IconComponent = tab.icon
                const isActive = activeTab === tab.id
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex-1 flex flex-col items-center py-3 px-4 rounded-2xl transition-all duration-300 ${
                      isActive 
                        ? 'bg-white text-blue-600' 
                        : 'text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {/* Icon and label */}
                    <div className="relative z-10 flex flex-col items-center space-y-1">
                      <IconComponent className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-current'}`} />
                      <span className={`text-xs font-medium ${isActive ? 'text-blue-600' : 'text-current'}`}>
                        {tab.label}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
        
        {/* Safe area padding for mobile devices */}
        <div className="h-6"></div>
      </nav>
    </div>
  )
}

export default SimpleDashboard
