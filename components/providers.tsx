"use client"

// Providers wrapper - CartProvider is now in layout.tsx directly
// This file kept for any future client-side providers
export function Providers({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}