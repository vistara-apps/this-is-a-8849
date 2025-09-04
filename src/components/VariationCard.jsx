import React, { useState } from 'react'
import { Share2, Copy, Download, Instagram, Music } from 'lucide-react'
import PostButton from './PostButton'

export default function VariationCard({ variation, onPost }) {
  const [copied, setCopied] = useState(false)

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(variation.caption)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="card p-6">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Image */}
        <div className="aspect-square bg-black rounded-md overflow-hidden">
          <img 
            src={variation.creativeURL} 
            alt="Ad variation"
            className="w-full h-full object-contain"
          />
        </div>
        
        {/* Content */}
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-text-primary mb-2">Generated Caption</h3>
            <div className="bg-surface rounded-md p-3 text-sm text-text-secondary">
              {variation.caption}
            </div>
            <button
              onClick={handleCopyCaption}
              className="flex items-center space-x-1 text-xs text-accent hover:text-green-400 mt-2"
            >
              <Copy className="w-3 h-3" />
              <span>{copied ? 'Copied!' : 'Copy caption'}</span>
            </button>
          </div>

          <div>
            <h4 className="font-medium text-text-primary mb-2">Platform Optimization</h4>
            <div className="flex space-x-2 text-xs">
              <span className="bg-pink-500/20 text-pink-400 px-2 py-1 rounded">Instagram Ready</span>
              <span className="bg-black/20 text-white px-2 py-1 rounded">TikTok Ready</span>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-medium text-text-primary">Post to Social Media</h4>
            <div className="grid grid-cols-2 gap-2">
              <PostButton
                platform="instagram"
                icon={<Instagram className="w-4 h-4" />}
                onClick={() => onPost(variation.variationId, 'instagram')}
              />
              <PostButton
                platform="tiktok"
                icon={<Music className="w-4 h-4" />}
                onClick={() => onPost(variation.variationId, 'tiktok')}
              />
            </div>
          </div>

          <div className="pt-2 border-t border-gray-700">
            <button className="flex items-center space-x-2 text-sm text-text-secondary hover:text-text-primary">
              <Download className="w-4 h-4" />
              <span>Download Image</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}