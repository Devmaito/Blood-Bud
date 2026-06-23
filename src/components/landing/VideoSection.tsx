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
    <section className="w-full">
      <div className="bg-cream">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8 lg:px-10">
          <div className="relative -mb-48 aspect-video w-full bg-black sm:-mb-56 lg:-mb-64">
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
                className="absolute inset-0 flex items-center justify-center bg-black/15 transition-colors hover:bg-black/25"
                aria-label="Play blood donation process video"
              >
                <span className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-black/75 text-white shadow-lg sm:h-24 sm:w-24">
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
      </div>

    {/* <div className="bg-tertiary pb-24 sm:pb-32" aria-hidden="true" /> */}
    </section>
  )
}
