"use client"

import { useState, useEffect } from "react"
import { ChevronDown, Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { navLinks } from "@/lib/constants"
import { useBanner } from "@/components/banner-provider"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const { isBannerVisible } = useBanner()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  if (pathname === "/free-call") {
    return (
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-300 top-0 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md shadow-sm"
            : "bg-background/80 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4 lg:py-5">
          <Link href="/free-call" className="flex flex-col">
            <span className="font-heading text-xl md:text-2xl tracking-tight text-foreground leading-tight">
              Roisin Nicholson
            </span>
            <span className="font-body text-[10px] text-muted-foreground tracking-[0.2em] uppercase">
              Grief &amp; Perinatal Loss Therapy
            </span>
          </Link>
          <a
            href="#book"
            className="inline-flex items-center justify-center rounded-sm bg-primary px-5 py-2.5 font-body text-sm text-primary-foreground hover:bg-primary-dark transition-all duration-200"
          >
            Book a free call
          </a>
        </div>
      </header>
    )
  }

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
        isBannerVisible ? "top-[37px]" : "top-0"
      } ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm"
          : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4 lg:py-5">
        {/* Logo / Home link */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex flex-col">
            <span className="font-heading text-xl md:text-2xl tracking-tight text-foreground leading-tight">
              Roisin Nicholson
            </span>
            <span className="font-body text-[10px] text-muted-foreground tracking-[0.2em] uppercase">
              Grief &amp; Perinatal Loss Therapy
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = link.children
              ? link.children.some((child) => child.href === pathname)
              : pathname === link.href
            const linkClass = `font-body text-sm transition-colors relative after:absolute after:bottom-[-2px] after:left-0 after:h-px after:w-0 hover:after:w-full after:bg-primary after:transition-all after:duration-300 ${
              isActive
                ? "text-foreground after:w-full"
                : "text-muted-foreground hover:text-foreground"
            }`

            if (!link.children) {
              return (
                <Link key={link.label} href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              )
            }

            return (
              <div key={link.label} className="relative group">
                <button
                  type="button"
                  aria-haspopup="true"
                  className={`${linkClass} inline-flex items-center gap-1`}
                >
                  {link.label}
                  <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                </button>
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-200">
                  <div className="min-w-[230px] rounded-md border border-border/60 bg-background shadow-lg py-2">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`block px-5 py-2.5 font-body text-sm transition-colors ${
                          pathname === child.href
                            ? "text-foreground bg-secondary"
                            : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
          <a
            href="/#waitlist"
            className="inline-flex items-center justify-center rounded-sm bg-primary px-6 py-2.5 font-body text-sm text-primary-foreground hover:bg-primary-dark transition-all duration-200 hover:shadow-md"
          >
            Join Waitlist
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-foreground p-2 -mr-2"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile slide-out menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[640px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-6 pb-6 gap-1 bg-background/95 backdrop-blur-md border-t border-border/30">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label} className="py-3 border-b border-border/30">
                <p className="font-body text-sm text-foreground mb-1">{link.label}</p>
                {link.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className={`block pl-4 py-2 font-body text-sm transition-colors ${
                      pathname === child.href
                        ? "text-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className={`font-body text-sm transition-colors py-3 border-b border-border/30 ${
                  pathname === link.href
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            )
          )}
          <a
            href="/#waitlist"
            className="inline-flex items-center justify-center rounded-sm bg-primary px-6 py-3 font-body text-sm text-primary-foreground hover:bg-primary-dark transition-colors mt-3 w-full"
          >
            Join Waitlist
          </a>
        </nav>
      </div>
    </header>
  )
}
