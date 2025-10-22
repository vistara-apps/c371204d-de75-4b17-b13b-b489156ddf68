'use client'

import { useEffect, useState } from 'react'
import { Video, Sparkles, TrendingUp, Users, ArrowRight, Play, Share2, DollarSign } from 'lucide-react'
import { ConnectWallet } from './components/ConnectWallet'
import { VideoGenerationFlow } from './components/VideoGenerationFlow'
import { StatsCard } from './components/StatsCard'
import { FeatureCard } from './components/FeatureCard'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <main className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Video className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-fg">VeoCommerce AI</h1>
              <p className="text-xs text-fg/60">Product Video Automation</p>
            </div>
          </div>
          <ConnectWallet />
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-accent/30 mb-6 animate-fade-in">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-sm text-fg/80">Powered by Google Veo 3.1</span>
        </div>
        
        <h2 className="text-5xl md:text-6xl font-bold text-fg mb-6 animate-fade-in">
          AI-Powered Product Videos
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
            for E-Commerce
          </span>
        </h2>
        
        <p className="text-xl text-fg/70 max-w-2xl mx-auto mb-8 animate-fade-in">
          Save $30K per collection shoot. Increase conversion rates by 40%. 
          Generate engaging product videos at scale, distributed socially on Farcaster.
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 animate-fade-in">
          <StatsCard
            icon={<DollarSign className="w-6 h-6" />}
            value="$30K"
            label="Saved per Collection"
            trend="+100%"
          />
          <StatsCard
            icon={<TrendingUp className="w-6 h-6" />}
            value="40%"
            label="Conversion Increase"
            trend="+40%"
          />
          <StatsCard
            icon={<Users className="w-6 h-6" />}
            value="10K+"
            label="Active Creators"
            trend="+25%"
          />
        </div>
      </section>

      {/* Video Generation Flow */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <VideoGenerationFlow />
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold text-fg mb-12 text-center">
          Everything You Need to Scale
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Video className="w-8 h-8" />}
            title="AI Video Generation"
            description="Transform product photos into professional model videos using Google Veo 3.1"
            gradient="from-accent to-primary"
          />
          
          <FeatureCard
            icon={<Share2 className="w-8 h-8" />}
            title="Farcaster Frames"
            description="Share dynamic product videos directly in Farcaster feeds with interactive buttons"
            gradient="from-primary to-purple-500"
          />
          
          <FeatureCard
            icon={<Play className="w-8 h-8" />}
            title="One-Click Campaigns"
            description="Generate entire video lookbooks from collection URLs automatically"
            gradient="from-purple-500 to-pink-500"
          />
          
          <FeatureCard
            icon={<DollarSign className="w-8 h-8" />}
            title="Creator Commissions"
            description="Enable Farcaster creators to earn on sales driven through their shared Frames"
            gradient="from-success to-accent"
          />
          
          <FeatureCard
            icon={<Users className="w-8 h-8" />}
            title="Token-Gated Content"
            description="Offer exclusive access to campaigns based on NFT holdings or Farcaster activity"
            gradient="from-warning to-error"
          />
          
          <FeatureCard
            icon={<TrendingUp className="w-8 h-8" />}
            title="Analytics Dashboard"
            description="Track video performance, engagement metrics, and commission earnings"
            gradient="from-accent to-success"
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="rounded-2xl bg-gradient-to-br from-surface to-surface/50 border border-accent/30 p-12 text-center">
          <h3 className="text-4xl font-bold text-fg mb-4">
            Ready to Transform Your E-Commerce?
          </h3>
          <p className="text-xl text-fg/70 mb-8 max-w-2xl mx-auto">
            Join leading brands using AI-powered video automation to drive sales and engagement.
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-accent to-primary text-white font-semibold hover:shadow-lg hover:shadow-accent/50 transition-all duration-200">
            Start Free Trial
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center text-fg/60 text-sm">
          <p>© 2024 VeoCommerce AI. Built on Base. Powered by Farcaster.</p>
        </div>
      </footer>
    </main>
  )
}
