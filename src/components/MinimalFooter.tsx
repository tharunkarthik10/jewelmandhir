import { MapPin } from 'lucide-react'
import type { CategoryId } from '../data/jewellery'

interface MinimalFooterProps {
  onSelectCategory: (category: Exclude<CategoryId, 'all'>) => void
}

interface StoreAddress {
  label: string
  line1: string
  line2: string
}

interface FooterLink {
  label: string
  href: string
}

const POLICY_LINKS: FooterLink[] = [
  { label: 'Return & Exchange Policy', href: '#atelier' },
  { label: 'Jewel Mandhir Rewards Policy', href: '#gifting' },
  { label: 'Lifetime Warranty Policy', href: '#atelier' },
  { label: 'Lifetime Buy-Back Policy', href: '#atelier' },
  { label: 'Payment Policy', href: '#appointment' },
  { label: 'Grievance Redressal Policy', href: '#appointment' },
  { label: 'Corporate Governance', href: '#about-us' },
  { label: 'Shipping & Delivery Policy', href: '#appointment' },
]

const HELP_LINKS: FooterLink[] = [
  { label: 'Contact Us', href: '#appointment' },
  { label: 'Terms of Service', href: '#top' },
  { label: 'Privacy Policy', href: '#top' },
  { label: 'Track Order', href: '#appointment' },
  { label: 'Return & Exchange', href: '#atelier' },
  { label: 'FAQs', href: '#appointment' },
]

const ABOUT_LINKS: FooterLink[] = [
  { label: 'Blogs', href: '#atelier' },
  { label: 'Contact Us', href: '#appointment' },
  { label: 'Stores & Services', href: '#appointment' },
  { label: 'About Us', href: '#about-us' },
]

const STORE_ADDRESSES: [StoreAddress, StoreAddress] = [
  {
    label: 'Showroom 1 — Flagship Salon',
    line1: '42 Heritage Arcade, Jubilee Hills',
    line2: 'Road No. 36, Hyderabad — 500033',
  },
  {
    label: 'Showroom 2 — Boutique & Atelier',
    line1: 'Road No. 12, Banjara Hills',
    line2: 'Hyderabad — 500034',
  },
]

const YEAR = new Date().getFullYear()

function FooterHeading({ title }: { title: string }) {
  return (
    <div>
      <h3 className="text-[15px] font-medium tracking-[0.01em] text-white">{title}</h3>
      <span aria-hidden="true" className="mt-2.5 block h-px w-12 bg-white/75" />
    </div>
  )
}

export function MinimalFooter({ onSelectCategory }: MinimalFooterProps) {
  return (
    <footer className="w-full bg-[#171614] text-white">
      <div className="mx-auto w-full px-6 pt-14 pb-8 sm:px-10 sm:pt-18 lg:px-14 lg:pt-20">
        {/* Top Row: Policy / Help / About Us + Two Addresses + OG Social Icons */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-12 lg:gap-x-8">
          {/* Policy */}
          <div className="lg:col-span-3">
            <FooterHeading title="Policy" />
            <ul className="mt-6 space-y-3 text-xs leading-relaxed font-light text-white/75">
              {POLICY_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div className="lg:col-span-2">
            <FooterHeading title="Help" />
            <ul className="mt-6 space-y-3 text-xs leading-relaxed font-light text-white/75">
              {HELP_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About Us */}
          <div className="lg:col-span-2">
            <FooterHeading title="About Us" />
            <ul className="mt-6 space-y-3 text-xs leading-relaxed font-light text-white/75">
              {ABOUT_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Addresses (2 Showrooms) */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-3">
            <FooterHeading title="Addresses" />
            <div className="mt-6 space-y-4 text-xs leading-relaxed font-light text-white/75">
              {STORE_ADDRESSES.map((addr) => (
                <div key={addr.label} className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 stroke-[1.6] text-white/75" />
                  <div>
                    <p className="font-medium text-white">{addr.label}</p>
                    <p>{addr.line1}</p>
                    <p>{addr.line2}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Follow Us (OG Instagram, WhatsApp & Facebook Icons) */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2">
            <FooterHeading title="Follow Us" />
            <div className="mt-6 flex items-center gap-3.5">
              {/* OG Instagram Full-Color Icon */}
              <a
                href="#appointment"
                aria-label="Follow Jewel Mandhir on Instagram"
                className="inline-flex h-8 w-8 items-center justify-center transition-transform duration-200 hover:scale-108"
              >
                <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
                  <defs>
                    <radialGradient id="ig-og-grad" cx="30%" cy="107%" r="150%">
                      <stop offset="0%" stopColor="#FDF497" />
                      <stop offset="5%" stopColor="#FDF497" />
                      <stop offset="45%" stopColor="#FD5949" />
                      <stop offset="60%" stopColor="#D6249F" />
                      <stop offset="90%" stopColor="#285AEB" />
                    </radialGradient>
                  </defs>
                  <rect width="24" height="24" rx="6" fill="url(#ig-og-grad)" />
                  <rect
                    x="5.2"
                    y="5.2"
                    width="13.6"
                    height="13.6"
                    rx="3.8"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.7"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="3.2"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.7"
                  />
                  <circle cx="16.1" cy="7.9" r="1" fill="#FFFFFF" />
                </svg>
              </a>

              {/* OG WhatsApp Full-Color Icon */}
              <a
                href="https://wa.me/919849022916"
                target="_blank"
                rel="noreferrer"
                aria-label="Message Jewel Mandhir on WhatsApp"
                className="inline-flex h-8 w-8 items-center justify-center transition-transform duration-200 hover:scale-108"
              >
                <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
                  <circle cx="12" cy="12" r="12" fill="#25D366" />
                  <path
                    d="M17.52 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"
                    fill="#FFFFFF"
                  />
                </svg>
              </a>

              {/* OG Facebook Full-Color Icon */}
              <a
                href="#appointment"
                aria-label="Follow Jewel Mandhir on Facebook"
                className="inline-flex h-8 w-8 items-center justify-center transition-transform duration-200 hover:scale-108"
              >
                <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true">
                  <circle cx="12" cy="12" r="12" fill="#1877F2" />
                  <path
                    d="M15.12 12.95l.46-3h-2.88V8c0-.82.4-1.62 1.69-1.62h1.31V3.83s-1.19-.2-2.32-.2c-2.37 0-3.92 1.44-3.92 4.04v2.28H6.82v3h2.64v7.25a10.6 10.6 0 0 0 3.24 0v-7.25h2.42z"
                    fill="#FFFFFF"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Middle-Bottom Signature Row: Editorial Statement Left + Official Gold & Ivory Logo Right */}
        <div className="mt-16 flex flex-col items-start justify-between gap-10 sm:mt-20 sm:flex-row sm:items-end">
          <p className="font-display max-w-md text-4xl leading-[1.05] font-light tracking-[-0.015em] text-white sm:text-5xl lg:text-[52px]">
            We believe in
            <br />
            <span className="font-semibold">radiance crafted</span>
            <br />
            <span className="font-semibold">for generations.</span>
          </p>

          <a
            href="#top"
            aria-label="Back to top — Jewel Mandhir"
            className="shrink-0 transition-opacity hover:opacity-85"
          >
            <img
              src="/images/jewel-mandhir-logo-light.png"
              alt="Jewel Mandhir — Temple of Radiant Elegance"
              className="h-16 w-auto object-contain sm:h-20 lg:h-24"
            />
          </a>
        </div>

        {/* Very Bottom Quiet Legal & Quick Links Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-[11px] font-light text-white/70 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <button
              type="button"
              onClick={() => onSelectCategory('earrings')}
              className="hover:text-white"
            >
              Gold Jewellery
            </button>
            <span aria-hidden="true" className="text-white/35">
              |
            </span>
            <button
              type="button"
              onClick={() => onSelectCategory('engagement')}
              className="hover:text-white"
            >
              Diamond Solitaires
            </button>
            <span aria-hidden="true" className="text-white/35">
              |
            </span>
            <a href="#gifting" className="hover:text-white">
              Gifting &amp; More
            </a>
            <span aria-hidden="true" className="text-white/35">
              |
            </span>
            <a href="#atelier" className="hover:text-white">
              BIS 916 Assurance
            </a>
            <span aria-hidden="true" className="text-white/35">
              |
            </span>
            <a href="#appointment" className="hover:text-white">
              Private Salon
            </a>
            <span aria-hidden="true" className="text-white/35">
              |
            </span>
            <a href="#top" className="hover:text-white">
              Privacy Policy
            </a>
            <span aria-hidden="true" className="text-white/35">
              |
            </span>
            <a href="#top" className="hover:text-white">
              Terms of Use
            </a>
          </div>

          <p className="shrink-0 tracking-[0.06em] uppercase">
            © Copyright {YEAR} Jewel Mandhir. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  )
}
