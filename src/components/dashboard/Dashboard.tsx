'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '@/contexts/AuthContext'
import { useProfile } from '@/contexts/ProfileContext'
import ProfileCard from './ProfileCard'
import QRCodeScreen from './QRCodeScreen'
import EditProfile from './EditProfile'
import Navigation from './Navigation'
import { FiUser, FiQrCode, FiEdit3, FiLogOut } from 'react-icons/fi'

type Tab = 'profile' | 'qr' | 'edit'

const Dashboard: React.FC = () => {
  const { logout, user } = useAuth()
  const { profile } = useProfile()
  const [activeTab, setActiveTab] = useState<Tab>('profile')

  const tabs = [
    { id: 'profile' as Tab, label: 'Profile', icon: FiUser },
    { id: 'qr' as Tab, label: 'QR Code', icon: FiQrCode },
    { id: 'edit' as Tab, label: 'Edit', icon: FiEdit3 },
  ]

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
    <div className="min-h-screen bg-gradient-to-br from-primary-500 via-accent-500 to-secondary-500 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.05, 0.08, 0.05],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-0 left-0 w-80 h-80 bg-white rounded-full blur-3xl"
        />
      </div>

      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 p-4 pt-8"
      >
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <FiUser className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white font-semibold text-lg">
                {profile?.name || user?.name || 'Welcome'}
              </h1>
              <p className="text-white/70 text-sm">Digital Identity</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={logout}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Logout"
          >
            <FiLogOut className="w-5 h-5 text-white" />
          </motion.button>
        </div>
      </motion.header>

      {/* Main content */}
      <main className="relative z-10 px-4 pb-24">
        <div className="max-w-md mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom Navigation */}
      <Navigation
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    </div>
  )
}

export default Dashboard
