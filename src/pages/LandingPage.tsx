import Header from '../components/layout/Header'
import HeroSection from '../components/landing/HeroSection'
import JourneySection from '../components/landing/JourneySection'
import PartnersSection from '../components/landing/PartnersSection'
import ProgramHighlights from '../components/landing/ProgramHighlights'
import VideoSection from '../components/landing/VideoSection'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Header />
      <main>
        <HeroSection />
        <VideoSection />
        <PartnersSection />
        <ProgramHighlights />
        <JourneySection />
      </main>
    </div>
  )
}
