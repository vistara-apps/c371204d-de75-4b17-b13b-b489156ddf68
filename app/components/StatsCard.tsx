'use client'

import { type ReactNode } from 'react'

interface StatsCardProps {
  icon: ReactNode
  value: string
  label: string
  trend: string
}

export function StatsCard({ icon, value, label, trend }: StatsCardProps) {
  return (
    <div className="rounded-xl bg-surface border border-white/10 p-6 hover:border-accent/50 transition-all duration-200">
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center text-accent">
          {icon}
        </div>
        <span className="text-sm font-medium text-success">{trend}</span>
      </div>
      <div className="text-3xl font-bold text-fg mb-1">{value}</div>
      <div className="text-sm text-fg/60">{label}</div>
    </div>
  )
}
