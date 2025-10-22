'use client'

import { type ReactNode } from 'react'

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
  gradient: string
}

export function FeatureCard({ icon, title, description, gradient }: FeatureCardProps) {
  return (
    <div className="group rounded-xl bg-surface border border-white/10 p-6 hover:border-accent/50 transition-all duration-200 hover:shadow-lg hover:shadow-accent/20">
      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-200`}>
        {icon}
      </div>
      <h4 className="text-xl font-semibold text-fg mb-2">{title}</h4>
      <p className="text-sm text-fg/60 leading-relaxed">{description}</p>
    </div>
  )
}
