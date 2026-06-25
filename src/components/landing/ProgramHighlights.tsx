import {
  BookOpenCheck,
  ClipboardCheck,
  HeartHandshake,
  Hospital,
  MapPin,
  UsersRound,
} from 'lucide-react'

const programs = [
  {
    title: 'Eligibility check',
    description:
      'Answer simple health and donation questions before joining the donor flow.',
    Icon: ClipboardCheck,
  },
  {
    title: 'Become a donor',
    description:
      'Create a donor profile with your blood group, location, and availability.',
    Icon: HeartHandshake,
  },
  {
    title: 'Request blood',
    description:
      'Submit urgent blood needs with blood type, hospital, location, and contact details.',
    Icon: Hospital,
  },
  {
    title: 'Blood donation 101',
    description:
      'Learn what to expect before, during, and after a safe blood donation.',
    Icon: BookOpenCheck,
  },
  {
    title: 'Locations',
    description:
      'Find nearby hospitals, donation centers, and approved collection points.',
    Icon: MapPin,
  },
  {
    title: 'Outreaches',
    description:
      'Connect with donation drives, awareness campaigns, and community events.',
    Icon: UsersRound,
  },
]

export default function ProgramHighlights() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <h2 className="mx-auto max-w-4xl text-center text-4xl font-black leading-tight text-ink sm:text-5xl">
          Everything you need to give, request, and respond faster
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {programs.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="group min-h-64 border border-black/12 bg-cream p-8 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-white hover:shadow-xl hover:shadow-primary/10"
            >
              <Icon
                className="h-10 w-10 text-amber transition-transform duration-300 group-hover:scale-110 group-hover:text-primary"
                strokeWidth={2.2}
                aria-hidden="true"
              />
              <h3 className="mt-9 text-2xl font-black text-ink">{title}</h3>
              <p className="mt-6 text-lg font-medium leading-relaxed text-neutral/78">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
