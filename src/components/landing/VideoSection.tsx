import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import donationVideo from '../../assets/bloodbud-video.mp4'

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlay = () => {
    const video = videoRef.current
    if (!video) return

    void video.play()
    setIsPlaying(true)
  }

  const handlePause = () => {
    setIsPlaying(false)
  }

  return (
    <section className="relative w-full overflow-hidden bg-cream py-16 sm:py-20">
      <div className="blood-hero-grid absolute inset-x-0 top-0 h-1/2 bg-cream" />
      <div className="absolute inset-x-0 bottom-0 h-[46%] bg-primary" />

      <div className="relative mx-auto max-w-[1060px] px-5 sm:px-8 lg:px-10">
        <div className="relative aspect-video w-full overflow-hidden bg-black shadow-2xl shadow-black/20">
          <video
            ref={videoRef}
            src={donationVideo}
            className="h-full w-full object-cover"
            controls={isPlaying}
            playsInline
            preload="metadata"
            onPause={handlePause}
            onEnded={handlePause}
          />

          {!isPlaying && (
            <button
              type="button"
              onClick={handlePlay}
              className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors hover:bg-black/30"
              aria-label="Play blood donation process video"
            >
              <span className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-black/85 text-cream shadow-lg sm:h-24 sm:w-24">
                <Play
                  size={40}
                  fill="currentColor"
                  className="ml-1.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
