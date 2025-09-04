import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import UploadZone from '../components/UploadZone'
import ImagePreview from '../components/ImagePreview'
import VariationCard from '../components/VariationCard'
import SocialConnectButton from '../components/SocialConnectButton'
import LoadingSpinner from '../components/LoadingSpinner'

export default function ProjectCreation() {
  const navigate = useNavigate()
  const { addProject, generateVariations } = useApp()
  
  const [step, setStep] = useState(1) // 1: upload, 2: generating, 3: results
  const [projectData, setProjectData] = useState({
    productName: '',
    originalImage: null,
    variations: []
  })
  const [isGenerating, setIsGenerating] = useState(false)

  const handleImageUpload = (file, imageUrl) => {
    setProjectData(prev => ({
      ...prev,
      originalImage: { file, url: imageUrl }
    }))
  }

  const handleProductNameChange = (e) => {
    setProjectData(prev => ({
      ...prev,
      productName: e.target.value
    }))
  }

  const handleGenerateVariations = async () => {
    if (!projectData.originalImage || !projectData.productName.trim()) {
      alert('Please provide both an image and product name')
      return
    }

    setIsGenerating(true)
    setStep(2)

    try {
      const variations = await generateVariations(
        projectData.originalImage.url,
        projectData.productName
      )
      
      const newProject = {
        projectId: `proj_${Date.now()}`,
        userId: 'user_123',
        productName: projectData.productName,
        originalImageURL: projectData.originalImage.url,
        generatedVariations: variations
      }

      addProject(newProject)
      setProjectData(prev => ({ ...prev, variations }))
      setStep(3)
    } catch (error) {
      console.error('Failed to generate variations:', error)
      alert('Failed to generate variations. Please try again.')
      setStep(1)
    } finally {
      setIsGenerating(false)
    }
  }

  const handlePostToSocial = (variationId, platform) => {
    // Simulate posting to social media
    console.log(`Posting variation ${variationId} to ${platform}`)
    alert(`Successfully posted to ${platform}! (Demo mode)`)
  }

  return (
    <div className="max-w-2xl mx-auto space-y-lg">
      {/* Progress Indicator */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        {[1, 2, 3].map(num => (
          <div key={num} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step >= num ? 'bg-accent text-black' : 'bg-surface text-text-secondary'
            }`}>
              {num}
            </div>
            {num < 3 && (
              <div className={`w-12 h-0.5 mx-2 ${
                step > num ? 'bg-accent' : 'bg-surface'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Upload */}
      {step === 1 && (
        <div className="space-y-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-text-primary mb-2">Create New Project</h1>
            <p className="text-text-secondary">Upload your product image and let AI create amazing variations</p>
          </div>

          <div className="card p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Product Name
              </label>
              <input
                type="text"
                value={projectData.productName}
                onChange={handleProductNameChange}
                placeholder="Enter your product name..."
                className="input w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Product Image
              </label>
              {projectData.originalImage ? (
                <ImagePreview 
                  image={projectData.originalImage}
                  onRemove={() => setProjectData(prev => ({ ...prev, originalImage: null }))}
                />
              ) : (
                <UploadZone onImageUpload={handleImageUpload} />
              )}
            </div>

            <button
              onClick={handleGenerateVariations}
              disabled={!projectData.originalImage || !projectData.productName.trim()}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Generate Ad Variations
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Generating */}
      {step === 2 && (
        <div className="text-center space-y-6">
          <h2 className="text-2xl font-bold text-text-primary">Generating Your Ad Variations</h2>
          <p className="text-text-secondary">Our AI is creating amazing variations of your product image...</p>
          <LoadingSpinner />
          <div className="card p-6">
            <div className="space-y-2 text-sm text-text-secondary">
              <p>✨ Analyzing your product image...</p>
              <p>🎨 Creating visual variations...</p>
              <p>📱 Optimizing for social platforms...</p>
              <p>📝 Generating captions...</p>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Results */}
      {step === 3 && (
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-text-primary mb-2">Your Ad Variations Are Ready!</h2>
            <p className="text-text-secondary">Choose variations to post to your social media accounts</p>
          </div>

          <div className="space-y-4">
            <SocialConnectButton />
            
            <div className="grid gap-4">
              {projectData.variations.map(variation => (
                <VariationCard
                  key={variation.variationId}
                  variation={variation}
                  onPost={handlePostToSocial}
                />
              ))}
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => navigate('/')}
                className="btn-primary flex-1"
              >
                Go to Dashboard
              </button>
              <button
                onClick={() => {
                  setStep(1)
                  setProjectData({ productName: '', originalImage: null, variations: [] })
                }}
                className="btn-secondary flex-1"
              >
                Create Another
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}