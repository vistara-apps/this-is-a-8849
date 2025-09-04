import React from 'react'
import { X, RotateCcw } from 'lucide-react'

export default function ImagePreview({ image, onRemove }) {
  return (
    <div className="relative card p-4">
      <div className="aspect-square bg-black rounded-md overflow-hidden mb-3">
        <img 
          src={image.url} 
          alt="Product preview"
          className="w-full h-full object-contain"
        />
      </div>
      
      <div className="flex items-center justify-between">
        <div className="text-sm text-text-secondary">
          <p>Ready for processing</p>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={onRemove}
            className="p-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-md transition-colors"
            title="Remove image"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}