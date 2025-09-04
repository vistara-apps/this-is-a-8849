import React from 'react'
import { Check, Zap, Star, Crown } from 'lucide-react'
import PlanSelector from '../components/PlanSelector'

export default function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: 29,
      icon: <Zap className="w-6 h-6" />,
      description: 'Perfect for small businesses getting started',
      features: [
        '50 variations per month',
        'Basic AI generation',
        'Standard support',
        'Instagram posting',
        'Basic analytics'
      ],
      popular: false
    },
    {
      name: 'Growth',
      price: 79,
      icon: <Star className="w-6 h-6" />,
      description: 'For growing businesses and agencies',
      features: [
        '200 variations per month',
        'Advanced AI generation',
        'Priority support',
        'Instagram + TikTok posting',
        'Advanced analytics',
        'Custom templates',
        'A/B testing tools'
      ],
      popular: true
    },
    {
      name: 'Pro',
      price: 199,
      icon: <Crown className="w-6 h-6" />,
      description: 'For large businesses and enterprises',
      features: [
        'Unlimited variations',
        'Premium AI models',
        '24/7 dedicated support',
        'All platforms',
        'Advanced analytics',
        'Custom branding',
        'API access',
        'White-label solution',
        'Early access to features'
      ],
      popular: false
    }
  ]

  return (
    <div className="space-y-lg">
      <div className="text-center">
        <h1 className="text-5xl font-extrabold text-text-primary mb-4">
          Choose Your Plan
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Select the perfect plan for your ad creation needs. All plans include our core AI-powered features.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {plans.map((plan, index) => (
          <PlanSelector
            key={plan.name}
            plan={plan}
            isMiddle={index === 1}
          />
        ))}
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto pt-lg">
        <h2 className="text-2xl font-bold text-text-primary text-center mb-8">
          Frequently Asked Questions
        </h2>
        
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="font-semibold text-text-primary mb-2">
              How does the AI generation work?
            </h3>
            <p className="text-text-secondary">
              Our AI analyzes your product image and creates multiple variations with different backgrounds, 
              styles, and compositions optimized for social media platforms.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold text-text-primary mb-2">
              Can I cancel my subscription anytime?
            </h3>
            <p className="text-text-secondary">
              Yes, you can cancel your subscription at any time. You'll continue to have access to your 
              plan features until the end of your billing period.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold text-text-primary mb-2">
              Which social media platforms are supported?
            </h3>
            <p className="text-text-secondary">
              We currently support Instagram and TikTok, with more platforms coming soon. All variations 
              are optimized for each platform's specific requirements.
            </p>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold text-text-primary mb-2">
              Do you offer refunds?
            </h3>
            <p className="text-text-secondary">
              We offer a 14-day money-back guarantee for all new subscriptions. If you're not satisfied, 
              we'll provide a full refund.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}