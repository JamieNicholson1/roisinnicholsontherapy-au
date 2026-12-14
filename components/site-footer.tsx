"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { crisisResources, siteConfig } from "@/lib/constants"

function FreeCallFooter() {
  return (
    <footer className="bg-[#3B3329] pt-12 pb-8">
      <div className="mx-auto max-w-3xl px-6">
        <div className="bg-white/5 rounded-lg p-5 mb-8 border border-white/10">
          <p className="font-body text-sm text-white/70 leading-relaxed text-center mb-3">
            <strong className="text-white/90">Important:</strong> This page
            does not provide crisis or emergency support. If you or someone
            you know is in immediate danger, please contact:
          </p>
          <p className="font-body text-xs text-white/60 leading-relaxed text-center">
            {crisisResources.map((r, i) => (
              <span key={r.name}>
                {i > 0 && <span className="text-white/25 mx-2">·</span>}
                <span className="text-white/80">{r.name}</span> {r.contact}
              </span>
            ))}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/40">
            © {new Date().getFullYear()} Roisin Nicholson Therapy
          </p>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-body text-xs text-white/50 hover:text-white/80 transition-colors"
            >
              {siteConfig.email}
            </a>
            <Link
              href="/privacy-policy"
              className="font-body text-xs text-white/50 hover:text-white/80 transition-colors"
            >
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export function SiteFooter() {
  const pathname = usePathname()
  if (pathname === "/free-call") return <FreeCallFooter />
  return <Footer />
}
