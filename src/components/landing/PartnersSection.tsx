import nbsaLogo from '../../assets/nbsa.jpg'
import noaLogo from '../../assets/noa.svg'
import nrcLogo from '../../assets/nrc.png'
import whoLogo from '../../assets/who1.png'

const partners = [
  { name: 'Nigerian Red Cross', logo: nrcLogo },
  { name: 'National Orientation Agency', logo: noaLogo },
  { name: 'World Health Organization', logo: whoLogo },
  { name: 'National Blood Service Agency', logo: nbsaLogo },
]

const repeatedPartners = [...partners, ...partners, ...partners]

export default function PartnersSection() {
  return (
    <section className="overflow-hidden bg-primary py-16 text-cream sm:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <h2 className="text-center text-4xl font-black sm:text-4xl">
          Our partners
        </h2>

        <div className="relative mt-14 overflow-hidden border-y border-cream/40 py-8">
          <div className="partner-marquee flex w-max items-center gap-18">
            {repeatedPartners.map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex h-24 w-42 shrink-0 items-center justify-center bg-cream px-7"
              >
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  className="max-h-16 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-8 pt-14 lg:grid-cols-[0.85fr_1fr] lg:items-start">
          <h3 className="max-w-xl text-2xl font-black leading-tight sm:text-3xl">
            Building a reliable bridge between willing donors and urgent needs
          </h3>
          <p className="max-w-2xl text-lg font-small leading-relaxed text-cream/100 sm:text-xl">
            BLOOD BUD is designed for the people who need blood fast and the
            donors ready to help. The platform keeps eligibility, requests,
            locations, and outreach support connected in one clear flow.
          </p>
        </div>
      </div>
    </section>
  )
}
