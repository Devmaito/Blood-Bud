import { Link } from 'react-router-dom'
import { Menu } from 'lucide-react'
import bloodBudLogo from '../../assets/BLOOD BUD (1).png'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Eligibility', to: '/eligibility' },
  { label: 'Donate', to: '/register' },
  { label: 'Request Blood', to: '/request-blood' },
  { label: 'About', to: '/about' },
]

export default function Header() {
  return (
    <header className="w-full border-b border-black/10 bg-cream">
      <div className="mx-auto flex h-24 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          to="/"
          className="flex shrink-0 items-center"
          aria-label="BLOOD BUD home"
        >
          <img
            src={bloodBudLogo}
            alt="BLOOD BUD"
            className="h-14 w-auto object-contain sm:h-16"
          />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-base font-medium text-neutral transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 sm:flex">
          <Link
            to="/eligibility"
            className="rounded-[6px] border border-secondary/35 bg-cream px-5 py-3 text-base font-bold text-secondary transition-colors hover:border-secondary hover:bg-white"
          >
            Check Eligibility
          </Link>
          <Link
            to="/request-blood"
            className="rounded-[6px] bg-primary px-6 py-3 text-base font-bold text-cream transition-colors hover:bg-secondary"
          >
            Request Blood
          </Link>
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-[6px] border border-black/15 text-ink lg:hidden"
          type="button"
          aria-label="Open navigation"
        >
          <Menu size={24} aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
