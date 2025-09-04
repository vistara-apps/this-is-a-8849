import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export function AppProvider({ children }) {
  const [user, setUser] = useState({
    userId: 'user_123',
    email: 'demo@example.com',
    subscriptionTier: 'starter',
    socialAccountConnections: []
  })

  const [projects, setProjects] = useState([
    {
      projectId: 'proj_1',
      userId: 'user_123',
      productName: 'Sample Product',
      originalImageURL: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
      generatedVariations: [
        {
          variationId: 'var_1',
          projectId: 'proj_1',
          creativeURL: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
          creationTimestamp: Date.now(),
          platformStatus: 'ready',
          caption: 'Check out this amazing product! 🔥 #product #amazing'
        }
      ]
    }
  ])

  const [currentProject, setCurrentProject] = useState(null)

  const addProject = (project) => {
    setProjects(prev => [...prev, project])
  }

  const updateProject = (projectId, updates) => {
    setProjects(prev => prev.map(p => p.projectId === projectId ? { ...p, ...updates } : p))
  }

  const generateVariations = async (originalImage, productName) => {
    // Simulate AI generation
    return new Promise((resolve) => {
      setTimeout(() => {
        const variations = [
          {
            variationId: `var_${Date.now()}_1`,
            creativeURL: originalImage + '&style=minimal',
            creationTimestamp: Date.now(),
            platformStatus: 'ready',
            caption: `Discover ${productName} - minimalist style 🎨 #minimal #product`
          },
          {
            variationId: `var_${Date.now()}_2`,
            creativeURL: originalImage + '&style=vibrant',
            creationTimestamp: Date.now(),
            platformStatus: 'ready',
            caption: `${productName} with vibrant colors! 🌈 #colorful #trendy`
          },
          {
            variationId: `var_${Date.now()}_3`,
            creativeURL: originalImage + '&style=lifestyle',
            creationTimestamp: Date.now(),
            platformStatus: 'ready',
            caption: `Live your best life with ${productName} ✨ #lifestyle #goals`
          }
        ]
        resolve(variations)
      }, 2000)
    })
  }

  return (
    <AppContext.Provider value={{
      user,
      setUser,
      projects,
      setProjects,
      currentProject,
      setCurrentProject,
      addProject,
      updateProject,
      generateVariations
    }}>
      {children}
    </AppContext.Provider>
  )
}