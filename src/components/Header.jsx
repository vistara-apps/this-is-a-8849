import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Zap, User, Settings } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Header() {
  const location = useLocation()
  const { user } = useApp()

  const isActive = (path) => location.pathname === path

  return (
    <header className="bg-surface border-b border-gray-700">
      <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Zap className="w-8 h-8 text-accent" />
            <div>
              <h1 className="text-xl font-bold text-text-primary">AdSpark Remix</h1>
              <p className="text-xs text-text-secondary">Ignite your ads</p>
            </div>
          </Link>

          <nav className="hidden md:flex space-x-6">
            <Link 
              to="/" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/') ? 'text-accent bg-accent/10' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Dashboard
            </Link>
            <Link 
              to="/create" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/create') ? 'text-accent bg-accent/10' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Create Project
            </Link>
            <Link 
              to="/pricing" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/pricing') ? 'text-accent bg-accent/10' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Pricing
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:block">
              <span className="text-xs text-text-secondary">Plan:</span>
              <span className="text-sm font-medium text-accent ml-1 capitalize">
                {user.subscriptionTier}
              </span>
            </div>
            <button className="flex items-center space-x-2 bg-surface hover:bg-gray-700 border border-gray-600 rounded-md px-3 py-2 transition-colors">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline text-sm">{user.email}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}