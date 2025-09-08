import React, { useState, useEffect } from 'react'

const CustomToast = ({ message, type = 'success', duration = 3000, onClose }) => {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(() => {
        onClose()
      }, 300) // Wait for fade out animation
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onClose])

  const getToastStyles = () => {
    const baseStyles = {
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 9999,
      padding: '16px 20px',
      borderRadius: '12px',
      backdropFilter: 'blur(15px)',
      WebkitBackdropFilter: 'blur(15px)',
      border: '1px solid',
      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4)',
      transition: 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      transform: isVisible ? 'translateX(0) scale(1)' : 'translateX(100%) scale(0.8)',
      opacity: isVisible ? 1 : 0,
      maxWidth: '400px',
      wordWrap: 'break-word',
      animation: isVisible ? 'toastSlideIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)' : 'none'
    }

    switch (type) {
      case 'success':
        return {
          ...baseStyles,
          background: 'rgba(17, 34, 64, 0.9)',
          borderColor: 'var(--primary-color)',
          color: 'var(--primary-color)'
        }
      case 'error':
        return {
          ...baseStyles,
          background: 'rgba(220, 53, 69, 0.9)',
          borderColor: '#dc3545',
          color: '#fff'
        }
      case 'warning':
        return {
          ...baseStyles,
          background: 'rgba(255, 193, 7, 0.9)',
          borderColor: '#ffc107',
          color: '#000'
        }
      case 'info':
        return {
          ...baseStyles,
          background: 'rgba(17, 34, 64, 0.9)',
          borderColor: 'var(--text-light)',
          color: 'var(--text-light)'
        }
      default:
        return {
          ...baseStyles,
          background: 'rgba(17, 34, 64, 0.9)',
          borderColor: 'var(--primary-color)',
          color: 'var(--primary-color)'
        }
    }
  }

  const getIcon = () => {
    switch (type) {
      case 'success':
        return '✅'
      case 'error':
        return '❌'
      case 'warning':
        return '⚠️'
      case 'info':
        return 'ℹ️'
      default:
        return '✅'
    }
  }

  return (
    <div 
      style={getToastStyles()}
      onMouseEnter={() => {
        // Add hover effect - pause the auto-dismiss timer
        const toastElement = document.querySelector(`[data-toast-id="${Date.now()}"]`)
        if (toastElement) {
          toastElement.style.animation = 'toastPulse 2s ease-in-out infinite'
        }
      }}
      onMouseLeave={() => {
        // Remove hover effect
        const toastElement = document.querySelector(`[data-toast-id="${Date.now()}")`)
        if (toastElement) {
          toastElement.style.animation = 'none'
        }
      }}
      data-toast-id={Date.now()}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ 
          fontSize: '20px',
          transition: 'all 0.3s ease',
          display: 'inline-block',
          animation: 'toastPulse 3s ease-in-out infinite',
          transform: 'rotate(0deg)'
        }}>
          {getIcon()}
        </span>
        <span style={{ 
          fontFamily: 'SF Mono, Fira Code, Fira Mono, Roboto Mono, monospace',
          fontSize: '14px',
          fontWeight: '500',
          lineHeight: '1.4'
        }}>
          {message}
        </span>
      </div>
    </div>
  )
}

export default CustomToast
