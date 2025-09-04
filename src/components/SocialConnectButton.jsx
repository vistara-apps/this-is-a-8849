import React, { useState } from 'react'
import { Plus, Check, Instagram, Music } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function SocialConnectButton() {
  const { user, setUser } = useApp()
  const [isConnecting, setIsConnecting] = useState(false)

  const handleConnect = async (platform) => {
    setIsConnecting(true)
    
    // Simulate OAuth connection
    setTimeout(() => {
      setUser(prev => ({
        ...prev,
        socialAccountConnections: [
          ...prev.socialAccountConnections.filter(conn => conn.platform !== platform),
          {
            platform,
            accountId: `${platform}_demo_account`,
            accountName: `@demo_${platform}`,
            connected: true,
            connectedAt: Date.now()
          }
        ]
      }))
      setIsConnecting(false)
    }, 1500)
  }

  const isConnected = (platform) => 
    user.socialAccountConnections.some(conn => conn.platform === platform && conn.connected)

  return (
    <div className="card p-4">
      <h3 className="font-semibold text-text-primary mb-3">Social Media Accounts</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Instagram */}
        <div className="flex items-center justify-between p-3 bg-surface rounded-md">
          <div className="flex items-center space-x-3">
            <Instagram className="w-5 h-5 text-pink-400" />
            <div>
              <div className="text-sm font-medium text-text-primary">Instagram</div>
              {isConnected('instagram') && (
                <div className="text-xs text-text-secondary">@demo_instagram</div>
              )}
            </div>
          </div>
          
          {isConnected('instagram') ? (
            <div className="flex items-center space-x-1 text-accent">
              <Check className="w-4 h-4" />
              <span className="text-xs">Connected</span>
            </div>
          ) : (
            <button
              onClick={() => handleConnect('instagram')}
              disabled={isConnecting}
              className="flex items-center space-x-1 text-xs text-primary hover:text-blue-400 disabled:opacity-50"
            >
              <Plus className="w-3 h-3" />
              <span>Connect</span>
            </button>
          )}
        </div>

        {/* TikTok */}
        <div className="flex items-center justify-between p-3 bg-surface rounded-md">
          <div className="flex items-center space-x-3">
            <Music className="w-5 h-5 text-white" />
            <div>
              <div className="text-sm font-medium text-text-primary">TikTok</div>
              {isConnected('tiktok') && (
                <div className="text-xs text-text-secondary">@demo_tiktok</div>
              )}
            </div>
          </div>
          
          {isConnected('tiktok') ? (
            <div className="flex items-center space-x-1 text-accent">
              <Check className="w-4 h-4" />
              <span className="text-xs">Connected</span>
            </div>
          ) : (
            <button
              onClick={() => handleConnect('tiktok')}
              disabled={isConnecting}
              className="flex items-center space-x-1 text-xs text-primary hover:text-blue-400 disabled:opacity-50"
            >
              <Plus className="w-3 h-3" />
              <span>Connect</span>
            </button>
          )}
        </div>
      </div>

      {isConnecting && (
        <div className="mt-3 text-xs text-text-secondary text-center">
          Connecting account... (Demo mode)
        </div>
      )}
    </div>
  )
}