import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import ProjectCreation from './pages/ProjectCreation'
import Pricing from './pages/Pricing'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <Header />
        <main className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-lg">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create" element={<ProjectCreation />} />
            <Route path="/pricing" element={<Pricing />} />
          </Routes>
        </main>
      </div>
    </AppProvider>
  )
}

export default App