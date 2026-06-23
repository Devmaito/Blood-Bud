import { Link } from 'react-router-dom'
import { Activity, ArrowRight,  } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="blood-hero-grid relative w-full overflow-hidden bg-cream">
      <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-[1440px] flex-col items-center px-5 pb-16 pt-24 text-center sm:px-8 lg:px-10 lg:pt-24">
        <div className="inline-flex max-w-full items-center gap-3 rounded-[6px] border border-teal/20 bg-teal/10 px-5 py-3 text-left text-sm font-medium text-ink sm:text-xl">
          <Activity className="h-5 w-5 shrink-0 text-amber" aria-hidden="true" />
          <span>
            Donor registration is open. Check your eligibility and be ready when
            your blood type is needed.
          </span>
        </div>

        <div className="mt-12 flex flex-col items-center gap-7">
          <h1 className="max-w-[1180px] text-[3.35rem] font-black uppercase leading-[0.98] text-ink sm:text-[5.2rem] lg:text-[6.7rem] xl:text-[7.25rem]">
            Donate Blood.
            <br />
            <span className="text-primary">Save Lives Faster.</span>
          </h1>

          <p className="max-w-[880px] text-lg font-medium leading-relaxed text-neutral/70 sm:text-2xl">
            BLOOD BUD connects eligible donors with urgent blood requests, helping
            patients, hospitals, and communities find lifesaving support when
            every minute matters.
          </p>

          <div className="flex flex-col items-center gap-4 pt-3 sm:flex-row">
            <Link
              to="/eligibility"
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-[6px] bg-primary px-8 py-4 text-base font-bold text-cream transition-colors hover:bg-secondary sm:w-auto"
            >
              Check Eligibility
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
            <Link
              to="/request-blood"
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-[6px] border border-secondary/35 bg-cream px-8 py-4 text-base font-bold text-secondary transition-colors hover:border-secondary hover:bg-white sm:w-auto"
            >
              Request Blood
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
