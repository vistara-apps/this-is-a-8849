import React from 'react'
import { Check } from 'lucide-react'

export default function PlanSelector({ plan, isMiddle = false }) {
  const handleSelectPlan = () => {
    // Simulate Stripe checkout
    alert(`Starting checkout for ${plan.name} plan... (Demo mode)`)
  }

  return (
    <div className={`card p-6 relative ${isMiddle ? 'ring-2 ring-accent' : ''}`}>
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <span className="bg-accent text-black px-3 py-1 rounded-full text-xs font-semibold">
            Most Popular
          </span>
        </div>
      )}

      <div className="text-center mb-6">
        <div className={`inline-flex p-3 rounded-full mb-4 ${
          isMiddle ? 'bg-accent/20 text-accent' : 'bg-surface text-text-secondary'
        }`}>
          {plan.icon}
        </div>
        
        <h3 className="text-xl font-bold text-text-primary mb-2">{plan.name}</h3>
        <p className="text-text-secondary text-sm mb-4">{plan.description}</p>
        
        <div className="mb-4">
          <span className="text-4xl font-bold text-text-primary">${plan.price}</span>
          <span className="text-text-secondary ml-1">/month</span>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        {plan.features.map((feature, index) => (
          <div key={index} className="flex items-center space-x-3">
            <Check className="w-4 h-4 text-accent flex-shrink-0" />
            <span className="text-sm text-text-secondary">{feature}</span>
          </div>
        ))}
      </div>

      <button
        onClick={handleSelectPlan}
        className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
          isMiddle 
            ? 'btn-accent' 
            : 'btn-secondary'
        }`}
      >
        Choose {plan.name}
      </button>
    </div>
  )
}