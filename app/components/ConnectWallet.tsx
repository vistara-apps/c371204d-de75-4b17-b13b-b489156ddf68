'use client'

import { Wallet } from 'lucide-react'

export function ConnectWallet() {
  return (
    <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-accent to-primary text-white font-medium hover:shadow-lg hover:shadow-accent/50 transition-all duration-200">
      <Wallet className="w-4 h-4" />
      Connect Wallet
    </button>
  )
}
