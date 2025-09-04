import React from 'react'
import { Clock, Image, Eye } from 'lucide-react'

export default function ProjectCard({ project }) {
  const variationCount = project.generatedVariations?.length || 0
  const lastModified = new Date(
    Math.max(...(project.generatedVariations?.map(v => v.creationTimestamp) || [Date.now()]))
  ).toLocaleDateString()

  return (
    <div className="card p-6 hover:shadow-lg transition-shadow cursor-pointer">
      <div className="aspect-square bg-surface rounded-md mb-4 overflow-hidden">
        {project.originalImageURL ? (
          <img 
            src={project.originalImageURL} 
            alt={project.productName}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Image className="w-8 h-8 text-text-secondary" />
          </div>
        )}
      </div>
      
      <h3 className="font-semibold text-text-primary mb-2 truncate">
        {project.productName}
      </h3>
      
      <div className="flex items-center justify-between text-sm text-text-secondary">
        <div className="flex items-center space-x-1">
          <Eye className="w-4 h-4" />
          <span>{variationCount} variations</span>
        </div>
        <div className="flex items-center space-x-1">
          <Clock className="w-4 h-4" />
          <span>{lastModified}</span>
        </div>
      </div>
    </div>
  )
}