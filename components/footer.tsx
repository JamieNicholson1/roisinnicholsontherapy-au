import Link from "next/link"
import Image from "next/image"
import { siteConfig, serviceLinks, crisisResources } from "@/lib/constants"

export function Footer() {
  return (
    <footer className="bg-[#3B3329] pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6">
        {/* Crisis disclaimer */}
        <div className="bg-white/5 rounded-lg p-5 mb-12 border border-white/10">
          <p className="font-body text-sm text-white/70 leading-relaxed text-center mb-3">
            <strong className="text-white/90">Important:</strong> This website
            does not provide crisis or emergency support. If you or someone you
            know is in immediate danger, please contact:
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

        <div className="grid md:grid-cols-4 gap-10 md:gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <p className="font-heading text-xl text-white leading-tight">
                Roisin Nicholson
              </p>
              <p className="font-body text-[10px] text-white/40 tracking-[0.2em] uppercase">
                Grief &amp; Perinatal Loss Therapy
              </p>
            </div>
            <p className="font-body text-sm text-white/50 leading-relaxed">
              Online therapy across Australia for grief and loss of every
              kind, including baby loss and pregnancy after loss. A safe space
              where none of your feelings are too much.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <Image
                src="/images/pacfa-rcc.png"
                alt="PACFA Registered Clinical Counsellor badge"
                width={56}
                height={56}
                className="rounded bg-white p-0.5"
              />
              <p className="font-body text-xs text-white/40 leading-relaxed">
                Mrs Roisin Nicholson
                <br />
                PACFA Reg. Clinical 33963
              </p>
            </div>
          </div>

          {/* Support */}
          <div>
            <p className="font-body text-xs tracking-[0.2em] text-white/40 uppercase mb-5">
              Support
            </p>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/grief-course"
                  className="font-body text-sm text-white/60 hover:text-white transition-colors"
                >
                  Grief Support Course
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-body text-xs tracking-[0.2em] text-white/40 uppercase mb-5">
              Quick Links
            </p>
            <ul className="space-y-3">
              {[
                { label: "About Roisin", href: "/about" },
                { label: "Therapy", href: "/therapy" },
                { label: "Pricing", href: "/pricing" },
                { label: "Questions", href: "/guides" },
                { label: "For Therapists", href: "/training/working-with-baby-loss" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <p className="font-body text-xs tracking-[0.2em] text-white/40 uppercase mb-5">
              Connect
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href="/#book"
                  className="font-body text-sm text-white/60 hover:text-white transition-colors"
                >
                  Book a free call
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm text-white/60 hover:text-white transition-colors"
                >
                  {siteConfig.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-body text-sm text-white/60 hover:text-white transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <a
              href="/privacy-policy"
              className="font-body text-xs text-white/30 hover:text-white/60 transition-colors"
            >
              Privacy Policy
            </a>
            <span className="text-white/20">|</span>
            <a
              href="/terms-conditions"
              className="font-body text-xs text-white/30 hover:text-white/60 transition-colors"
            >
              Terms &amp; Conditions
            </a>
          </div>
          <p className="font-body text-xs text-white/30 text-center sm:text-right">
            Roisin Nicholson Therapy · Services provided under Australian law.
          </p>
        </div>
      </div>
    </footer>
  )
}
