'use client'

import { ArrowRight, Upload, Sparkles, Video } from 'lucide-react'

export function VideoGenerationFlow() {
  return (
    <div className="rounded-2xl bg-surface border border-white/10 p-8">
      <h3 className="text-2xl font-bold text-fg mb-8 text-center">
        Product Video Automation
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* Step 1 */}
        <div className="text-center space-y-4">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-accent/20 to-primary/20 border border-accent/30 flex items-center justify-center">
            <Upload className="w-10 h-10 text-accent" />
          </div>
          <h4 className="text-lg font-semibold text-fg">Upload Products</h4>
          <p className="text-sm text-fg/60">
            Paste your e-commerce collection URL or upload product photos
          </p>
        </div>

        <div className="hidden md:flex justify-center">
          <ArrowRight className="w-8 h-8 text-accent" />
        </div>

        {/* Step 2 */}
        <div className="text-center space-y-4">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20 border border-primary/30 flex items-center justify-center animate-pulse-glow">
            <Sparkles className="w-10 h-10 text-primary" />
          </div>
          <h4 className="text-lg font-semibold text-fg">AI Processing</h4>
          <p className="text-sm text-fg/60">
            Google Veo 3.1 generates professional model videos
          </p>
        </div>

        <div className="hidden md:flex justify-center">
          <ArrowRight className="w-8 h-8 text-accent" />
        </div>

        {/* Step 3 */}
        <div className="text-center space-y-4">
          <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-purple-500/20 to-success/20 border border-success/30 flex items-center justify-center">
            <Video className="w-10 h-10 text-success" />
          </div>
          <h4 className="text-lg font-semibold text-fg">Share & Earn</h4>
          <p className="text-sm text-fg/60">
            Distribute on Farcaster and track engagement
          </p>
        </div>
      </div>

      <div className="mt-8 text-center">
        <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-accent to-primary text-white font-semibold hover:shadow-lg hover:shadow-accent/50 transition-all duration-200">
          Generate Your First Video
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
