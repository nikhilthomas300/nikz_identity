import React from 'react'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  }

  return (
    <div className={`min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-500 to-accent-600 ${className}`}>
      <div className="glass rounded-3xl p-8 flex flex-col items-center space-y-6">
        <div className={`loading-spinner ${sizeClasses[size]}`}></div>
        <div className="text-white text-lg font-medium">Loading...</div>
        <div className="text-white/70 text-sm">Setting up your identity</div>
      </div>
    </div>
  )
}

export default LoadingSpinner
