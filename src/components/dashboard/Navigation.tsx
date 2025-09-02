'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { IconType } from 'react-icons'

interface Tab {
  id: string
  label: string
  icon: IconType
}

interface NavigationProps {
  tabs: Tab[]
  activeTab: string
  onTabChange: (tab: string) => void
}

const Navigation: React.FC<NavigationProps> = ({ tabs, activeTab, onTabChange }) => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-50 p-4"
    >
      <div className="max-w-md mx-auto">
        <div className="glass rounded-3xl p-2 backdrop-blur-xl border border-white/20 shadow-2xl">
          <div className="flex items-center justify-around">
            {tabs.map((tab, index) => {
              const IconComponent = tab.icon
              const isActive = activeTab === tab.id
              
              return (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onTabChange(tab.id)}
                  className={`relative flex-1 flex flex-col items-center py-3 px-4 rounded-2xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-white text-primary-600' 
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                  initial={false}
                  animate={{ 
                    backgroundColor: isActive ? '#ffffff' : 'transparent',
                    color: isActive ? '#0284c7' : '#ffffff'
                  }}
                  transition={{ delay: index * 0.1 }}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-white rounded-2xl shadow-lg"
                      initial={false}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30
                      }}
                    />
                  )}
                  
                  {/* Icon and label */}
                  <div className="relative z-10 flex flex-col items-center space-y-1">
                    <IconComponent className={`w-5 h-5 ${isActive ? 'text-primary-600' : 'text-current'}`} />
                    <span className={`text-xs font-medium ${isActive ? 'text-primary-600' : 'text-current'}`}>
                      {tab.label}
                    </span>
                  </div>
                  
                  {/* Ripple effect */}
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 bg-primary-500 rounded-2xl"
                      initial={{ scale: 0, opacity: 0.3 }}
                      animate={{ scale: 1.5, opacity: 0 }}
                      transition={{ duration: 0.5 }}
                    />
                  )}
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>
      
      {/* Safe area padding for mobile devices */}
      <div className="h-6"></div>
    </motion.nav>
  )
}

export default Navigation
