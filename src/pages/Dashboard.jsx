import React from 'react'
import { Link } from 'react-router-dom'
import { Plus, Image, Clock, Share2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ProjectCard from '../components/ProjectCard'
import StatsCard from '../components/StatsCard'

export default function Dashboard() {
  const { projects, user } = useApp()

  const totalVariations = projects.reduce((sum, project) => 
    sum + (project.generatedVariations?.length || 0), 0
  )

  const recentProjects = projects.slice(0, 3)

  return (
    <div className="space-y-lg">
      {/* Welcome Section */}
      <div className="text-center py-8">
        <h1 className="text-5xl font-extrabold text-text-primary mb-4">
          Welcome to AdSpark Remix
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Transform your product images into multiple ad variations with AI-powered creativity
        </p>
        <Link 
          to="/create" 
          className="inline-flex items-center space-x-2 btn-accent mt-6 text-lg px-8 py-3"
        >
          <Plus className="w-5 h-5" />
          <span>Create New Project</span>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatsCard
          icon={<Image className="w-6 h-6 text-primary" />}
          title="Total Projects"
          value={projects.length}
          subtitle="Active campaigns"
        />
        <StatsCard
          icon={<Clock className="w-6 h-6 text-accent" />}
          title="Ad Variations"
          value={totalVariations}
          subtitle="Generated this month"
        />
        <StatsCard
          icon={<Share2 className="w-6 h-6 text-purple-400" />}
          title="Plan Limit"
          value={user.subscriptionTier === 'starter' ? '50' : user.subscriptionTier === 'growth' ? '200' : 'Unlimited'}
          subtitle="Monthly variations"
        />
      </div>

      {/* Recent Projects */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-text-primary">Recent Projects</h2>
          {projects.length > 3 && (
            <Link 
              to="/projects" 
              className="text-accent hover:text-green-400 text-sm font-medium"
            >
              View all →
            </Link>
          )}
        </div>

        {projects.length === 0 ? (
          <div className="card p-8 text-center">
            <Image className="w-16 h-16 text-text-secondary mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-primary mb-2">No projects yet</h3>
            <p className="text-text-secondary mb-6">
              Start by creating your first project and generating ad variations
            </p>
            <Link to="/create" className="btn-primary">
              Create Your First Project
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentProjects.map(project => (
              <ProjectCard key={project.projectId} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}