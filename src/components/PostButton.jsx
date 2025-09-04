import React from 'react'

export default function PostButton({ platform, icon, onClick, disabled = false }) {
  const platformColors = {
    instagram: 'bg-pink-500 hover:bg-pink-600',
    tiktok: 'bg-black hover:bg-gray-800',
    facebook: 'bg-blue-600 hover:bg-blue-700',
    twitter: 'bg-blue-400 hover:bg-blue-500'
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center justify-center space-x-2 px-3 py-2 rounded-md text-white text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
        platformColors[platform] || 'bg-gray-600 hover:bg-gray-700'
      }`}
    >
      {icon}
      <span className="capitalize">{platform}</span>
    </button>
  )
}