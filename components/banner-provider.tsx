"use client"

import { createContext, useContext, type ReactNode } from "react"

interface BannerContextType {
  isBannerVisible: boolean
  dismissBanner: () => void
}

const BannerContext = createContext<BannerContextType>({
  isBannerVisible: false,
  dismissBanner: () => {},
})

export function useBanner() {
  return useContext(BannerContext)
}

export function BannerProvider({ children }: { children: ReactNode }) {
  return (
    <BannerContext.Provider
      value={{ isBannerVisible: false, dismissBanner: () => {} }}
    >
      {children}
    </BannerContext.Provider>
  )
}
