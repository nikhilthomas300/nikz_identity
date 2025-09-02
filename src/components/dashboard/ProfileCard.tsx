'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { useProfile } from '@/contexts/ProfileContext'
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiBuilding2, FiGlobe } from 'react-icons/fi'

const ProfileCard: React.FC = () => {
  const { profile } = useProfile()

  if (!profile) {
    return (
      <div className="glass rounded-3xl p-6 animate-pulse">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-white/20 rounded-full"></div>
          <div className="flex-1">
            <div className="h-6 bg-white/20 rounded-lg mb-2"></div>
            <div className="h-4 bg-white/20 rounded-lg w-2/3"></div>
          </div>
        </div>
      </div>
    )
  }

  const contactItems = [
    { icon: FiMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: FiPhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
    { icon: FiBuilding2, label: 'Company', value: profile.company },
    { icon: FiMapPin, label: 'Address', value: profile.address },
    { icon: FiLinkedin, label: 'LinkedIn', value: profile.linkedin, href: profile.linkedin },
    { icon: FiGlobe, label: 'Website', value: profile.website, href: profile.website },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Main profile card */}
      <div className="glass rounded-3xl p-6 backdrop-blur-xl border border-white/20">
        {/* Header with photo and name */}
        <div className="flex items-center space-x-4 mb-6">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative"
          >
            {profile.photo ? (
              <img
                src={profile.photo}
                alt={profile.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-white/30"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center">
                <span className="text-white text-xl font-bold">
                  {profile.name.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
          </motion.div>
          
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

        {/* Bio */}
        {profile.bio && (
          <div className="mb-6">
            <p className="text-white/80 text-sm leading-relaxed">{profile.bio}</p>
          </div>
        )}

        {/* Contact information */}
        <div className="space-y-3">
          {contactItems.map((item, index) => {
            if (!item.value) return null
            
            const IconComponent = item.icon
            const content = (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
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
              </motion.div>
            )

            return item.href ? (
              <motion.a
                key={index}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="block"
              >
                {content}
              </motion.a>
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
    </motion.div>
  )
}

export default ProfileCard
