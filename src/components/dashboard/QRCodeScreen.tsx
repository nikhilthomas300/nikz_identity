'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useProfile } from '@/contexts/ProfileContext'
import QRCode from 'qrcode'
import { FiDownload, FiShare2, FiUser } from 'react-icons/fi'

const QRCodeScreen: React.FC = () => {
  const { profile, generateQRCode } = useProfile()
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('')
  const [isGenerating, setIsGenerating] = useState(false)

  useEffect(() => {
    if (profile) {
      generateQR()
    }
  }, [profile])

  const generateQR = async () => {
    if (!profile) return
    
    setIsGenerating(true)
    try {
      const vCardData = generateQRCode()
      const url = await QRCode.toDataURL(vCardData, {
        errorCorrectionLevel: 'M',
        type: 'image/png',
        quality: 0.92,
        margin: 1,
        color: {
          dark: '#1a1a1a',
          light: '#FFFFFF',
        },
        width: 300,
      })
      setQrCodeUrl(url)
    } catch (error) {
      console.error('Failed to generate QR code:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadQRCode = () => {
    if (!qrCodeUrl) return
    
    const link = document.createElement('a')
    link.href = qrCodeUrl
    link.download = `${profile?.name || 'contact'}-qr-code.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const shareQRCode = async () => {
    if (!qrCodeUrl) return

    try {
      if (navigator.share) {
        // Convert data URL to blob
        const response = await fetch(qrCodeUrl)
        const blob = await response.blob()
        const file = new File([blob], `${profile?.name || 'contact'}-qr-code.png`, {
          type: 'image/png',
        })

        await navigator.share({
          title: `${profile?.name || 'Contact'} - Digital Business Card`,
          text: 'Scan this QR code to save my contact information',
          files: [file],
        })
      } else {
        // Fallback for browsers without Web Share API
        if (navigator.clipboard) {
          await navigator.clipboard.write([
            new ClipboardItem({
              'image/png': fetch(qrCodeUrl).then(r => r.blob()),
            }),
          ])
          alert('QR code copied to clipboard!')
        }
      }
    } catch (error) {
      console.error('Failed to share QR code:', error)
      // Fallback: trigger download
      downloadQRCode()
    }
  }

  const saveContact = () => {
    if (!profile) return
    
    const vCardData = generateQRCode()
    const blob = new Blob([vCardData], { type: 'text/vcard' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${profile.name.replace(/\s+/g, '_')}.vcf`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  if (!profile) {
    return (
      <div className="glass rounded-3xl p-8 text-center">
        <div className="text-white/60">Loading profile...</div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* QR Code Card */}
      <div className="glass rounded-3xl p-8 backdrop-blur-xl border border-white/20 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h2 className="text-white text-xl font-bold mb-2">Your QR Code</h2>
          <p className="text-white/70 text-sm mb-6">
            Share your digital business card instantly
          </p>

          {/* QR Code Display */}
          <div className="relative inline-block mb-6">
            {isGenerating ? (
              <div className="w-64 h-64 bg-white/10 rounded-3xl flex items-center justify-center">
                <div className="loading-spinner"></div>
              </div>
            ) : qrCodeUrl ? (
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative"
              >
                <img
                  src={qrCodeUrl}
                  alt="QR Code"
                  className="w-64 h-64 rounded-3xl bg-white p-4 shadow-2xl animate-pulse-glow"
                />
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
              </motion.div>
            ) : (
              <div className="w-64 h-64 bg-white/10 rounded-3xl flex items-center justify-center">
                <FiUser className="w-16 h-16 text-white/40" />
              </div>
            )}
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
        </motion.div>
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-1 gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={downloadQRCode}
          disabled={!qrCodeUrl}
          className="w-full bg-white text-primary-600 font-semibold py-4 px-6 rounded-2xl
                   hover:bg-white/90 transition-all duration-300 flex items-center justify-center
                   space-x-3 shadow-lg disabled:opacity-50 btn-hover"
        >
          <FiDownload className="w-5 h-5" />
          <span>Download QR Code</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={shareQRCode}
          disabled={!qrCodeUrl}
          className="w-full bg-white/20 text-white font-semibold py-4 px-6 rounded-2xl
                   hover:bg-white/30 transition-all duration-300 flex items-center justify-center
                   space-x-3 shadow-lg disabled:opacity-50 btn-hover backdrop-blur-sm"
        >
          <FiShare2 className="w-5 h-5" />
          <span>Share QR Code</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={saveContact}
          className="w-full bg-gradient-to-r from-accent-500 to-secondary-500 text-white font-semibold py-4 px-6 rounded-2xl
                   hover:from-accent-600 hover:to-secondary-600 transition-all duration-300 flex items-center justify-center
                   space-x-3 shadow-lg btn-hover"
        >
          <FiUser className="w-5 h-5" />
          <span>Save Contact</span>
        </motion.button>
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
    </motion.div>
  )
}

export default QRCodeScreen
