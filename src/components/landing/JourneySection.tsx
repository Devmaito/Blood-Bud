import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BadgeCheck,
  CalendarCheck,
  Droplets,
  HeartPulse,
  MapPinned,
} from 'lucide-react'

const journeySteps = [
  {
    title: 'Eligibility check',
    meta: '2-3 minutes',
    description:
      'Confirm basic health, age, weight, recent medication, and last donation details before moving forward.',
    Icon: BadgeCheck,
  },
  {
    title: 'Create your donor profile',
    meta: 'One-time setup',
    description:
      'Add your blood group, contact details, location, and when you are available to donate.',
    Icon: HeartPulse,
  },
  {
    title: 'Get matched to urgent requests',
    meta: 'Nearby alerts',
    description:
      'BLOOD BUD can surface requests that match your blood type and are close enough for you to help quickly.',
    Icon: MapPinned,
  },
  {
    title: 'Visit the donation point',
    meta: 'Hospital or drive',
    description:
      'Arrive at the listed location, complete the final screening, and follow the care team instructions.',
    Icon: CalendarCheck,
  },
  {
    title: 'Donate, recover, and update status',
    meta: 'Lifesaving impact',
    description:
      'Complete the donation, rest briefly, hydrate, and update your dashboard until you are eligible again.',
    Icon: Droplets,
  },
]

const clamp = (value: number) => Math.min(1, Math.max(0, value))

export default function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)
  const activeIndex = Math.min(
    journeySteps.length - 1,
    Math.floor(progress * journeySteps.length),
  )

  useEffect(() => {
    const updateProgress = () => {
      const section = sectionRef.current
      if (!section) return

      const rect = section.getBoundingClientRect()
      const scrollableDistance = rect.height - window.innerHeight
      const travelled = window.innerHeight * 0.28 - rect.top
      const nextProgress =
        scrollableDistance <= 0 ? 1 : clamp(travelled / scrollableDistance)

      setProgress(nextProgress)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="bg-[#1b0708] py-16 text-cream sm:py-24 lg:py-0"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1fr] lg:px-10">
        <div className="lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:items-center">
          <div className="max-w-2xl py-0 lg:py-24">
            <p className="text-base font-black uppercase text-amber">
              Donor journey
            </p>
            <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
              Your journey to start saving lives
            </h2>
            <p className="mt-7 text-lg font-medium leading-relaxed text-cream/78 sm:text-xl">
              From a quick eligibility check to a completed donation, BLOOD BUD
              keeps the process clear so donors know what to do next and requesters
              can get help faster.
            </p>
            <Link
              to="/eligibility"
              className="mt-10 inline-flex min-h-14 items-center justify-center rounded-[6px] bg-primary px-8 py-4 text-base font-bold text-cream transition-colors hover:bg-secondary"
            >
              Start eligibility check
            </Link>
          </div>
        </div>

        <div className="relative pb-8 lg:py-32">
          <div className="absolute left-5 top-0 hidden h-full w-px bg-cream/18 sm:block" />
          <div
            className="absolute left-5 top-0 hidden w-px origin-top bg-amber sm:block"
            style={{ height: `${progress * 100}%` }}
            aria-hidden="true"
          />

          <div className="space-y-16 sm:space-y-24">
            {journeySteps.map(({ title, meta, description, Icon }, index) => {
              const isActive = index <= activeIndex

              return (
                <article
                  key={title}
                  className="relative grid gap-5 sm:grid-cols-[4rem_1fr]"
                >
                  <div className="relative hidden sm:block">
                    <span
                      className={`absolute left-5 top-2 h-9 w-9 -translate-x-1/2 rounded-full border transition duration-300 ${
                        isActive
                          ? 'border-amber bg-amber shadow-[0_0_32px_rgba(255,183,3,0.45)]'
                          : 'border-cream/24 bg-[#1b0708]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="border border-cream/14 bg-cream/[0.035] p-7 transition duration-300 hover:border-amber/60 hover:bg-cream/[0.06] sm:p-8">
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-amber text-ink">
                        <Icon size={26} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-black uppercase text-amber">
                          Step {index + 1} / {journeySteps.length}
                        </p>
                        <h3 className="text-2xl font-black text-cream">
                          {title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-7 text-lg font-semibold text-cream/60">
                      {meta}
                    </p>
                    <p className="mt-3 max-w-2xl text-lg font-medium leading-relaxed text-cream/80">
                      {description}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
