import Header from '../components/layout/Header'
import HeroSection from '../components/landing/HeroSection'
import VideoSection from '../components/landing/VideoSection'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Header />
      <main>
        <HeroSection />
        <VideoSection />
      </main>
    </div>
  )
}
