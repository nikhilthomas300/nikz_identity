'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '@/contexts/AuthContext'
import { FiUser, FiShield, FiArrowRight } from 'react-icons/fi'
import { FaMicrosoft } from 'react-icons/fa'

const LoginScreen: React.FC = () => {
  const { login, isLoading } = useAuth()
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary-500 via-accent-500 to-secondary-500 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-1/2 -left-1/2 w-full h-full bg-white rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-white rounded-full blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        {/* Main card */}
        <div className="glass rounded-3xl p-8 shadow-2xl backdrop-blur-xl border border-white/20">
          {/* Logo and branding */}
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-center mb-8"
          >
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
              <FiUser className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">NikZ Identity</h1>
            <p className="text-white/80 text-sm">Your Digital Business Card Platform</p>
          </motion.div>

          {/* Features showcase */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="space-y-4 mb-8"
          >
            <div className="flex items-center space-x-3 text-white/90">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <FiShield className="w-4 h-4" />
              </div>
              <span className="text-sm">Enterprise-grade security</span>
            </div>
            <div className="flex items-center space-x-3 text-white/90">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <FiUser className="w-4 h-4" />
              </div>
              <span className="text-sm">Professional digital identity</span>
            </div>
            <div className="flex items-center space-x-3 text-white/90">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <FiArrowRight className="w-4 h-4" />
              </div>
              <span className="text-sm">Instant QR code sharing</span>
            </div>
          </motion.div>

          {/* Login button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={login}
            disabled={isLoading}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="w-full bg-white text-primary-600 font-semibold py-4 px-6 rounded-2xl
                     hover:bg-white/90 transition-all duration-300 flex items-center justify-center
                     space-x-3 shadow-lg hover:shadow-xl disabled:opacity-70 btn-hover
                     relative overflow-hidden group"
          >
            {isLoading ? (
              <div className="loading-spinner"></div>
            ) : (
              <>
                <FaMicrosoft className="w-5 h-5" />
                <span>Continue with Microsoft</span>
                <motion.div
                  animate={{ x: isHovered ? 5 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FiArrowRight className="w-5 h-5" />
                </motion.div>
              </>
            )}
          </motion.button>

          {/* Security notice */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="text-center text-white/60 text-xs mt-6"
          >
            Secured by Microsoft Azure Active Directory
          </motion.p>
        </div>

        {/* Bottom info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="text-center mt-6"
        >
          <p className="text-white/60 text-sm">
            Create your professional digital identity in seconds
          </p>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default LoginScreen
