import React from 'react'

export default function StatsCard({ icon, title, value, subtitle }) {
  return (
    <div className="card p-6">
      <div className="flex items-center space-x-3 mb-3">
        {icon}
        <h3 className="font-semibold text-text-primary">{title}</h3>
      </div>
      <div>
        <div className="text-3xl font-bold text-text-primary mb-1">{value}</div>
        <div className="text-sm text-text-secondary">{subtitle}</div>
      </div>
    </div>
  )
}