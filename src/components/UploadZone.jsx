import React, { useRef, useState } from 'react'
import { Upload, Image as ImageIcon } from 'lucide-react'

export default function UploadZone({ onImageUpload }) {
  const fileInputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleFileSelect = (files) => {
    const file = files[0]
    if (file && file.type.startsWith('image/')) {
      const imageUrl = URL.createObjectURL(file)
      onImageUpload(file, imageUrl)
    } else {
      alert('Please select a valid image file')
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    handleFileSelect(e.dataTransfer.files)
  }

  return (
    <div
      className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
        isDragging 
          ? 'border-accent bg-accent/5' 
          : 'border-gray-600 hover:border-gray-500'
      }`}
      onClick={() => fileInputRef.current?.click()}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => handleFileSelect(e.target.files)}
        className="hidden"
      />
      
      <div className="space-y-4">
        <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center ${
          isDragging ? 'bg-accent/20' : 'bg-surface'
        }`}>
          {isDragging ? (
            <Upload className="w-8 h-8 text-accent" />
          ) : (
            <ImageIcon className="w-8 h-8 text-text-secondary" />
          )}
        </div>
        
        <div>
          <p className="text-text-primary font-medium mb-1">
            {isDragging ? 'Drop your image here' : 'Click to upload or drag and drop'}
          </p>
          <p className="text-text-secondary text-sm">
            PNG, JPG, GIF up to 10MB
          </p>
        </div>
      </div>
    </div>
  )
}