'use client'

import { useEffect, useState } from 'react'

interface HeroBackgroundProps {
  bgMode: string
  bgImagesStr: string
  bgVideoUrl: string
}

export default function HeroBackground({ bgMode, bgImagesStr, bgVideoUrl }: HeroBackgroundProps) {
  const [images, setImages] = useState<string[]>([])
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (bgMode === 'carousel' && bgImagesStr) {
      const urls = bgImagesStr
        .split(',')
        .map((url) => url.trim())
        .filter((url) => url.length > 0)
      setImages(urls)
      setActiveIndex(0)
    }
  }, [bgMode, bgImagesStr])

  useEffect(() => {
    if (bgMode !== 'carousel' || images.length <= 1) return

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [bgMode, images])

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
      {/* 1. Dark overlay and depth gradient for maximum contrast and readability */}
      <div className="absolute inset-0 bg-brand-black/75 asphalt-gradient z-10 pointer-events-none"></div>

      {/* 2. Looping Video Background */}
      {bgMode === 'video' && bgVideoUrl && (
        <video
          key={bgVideoUrl}
          src={bgVideoUrl}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-35 transition-opacity duration-1000 z-0"
        />
      )}

      {/* 3. Image Carousel Background */}
      {bgMode === 'carousel' && images.length > 0 && (
        <div className="absolute inset-0 w-full h-full z-0">
          {images.map((url, idx) => (
            <div
              key={url + '-' + idx}
              style={{ backgroundImage: `url(${url})` }}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
                idx === activeIndex ? 'opacity-25 z-0' : 'opacity-0 -z-10'
              }`}
            />
          ))}
        </div>
      )}

      {/* 4. Default Gradient Fallback / stripes */}
      {(bgMode === 'gradient' || 
        (bgMode === 'video' && !bgVideoUrl) || 
        (bgMode === 'carousel' && images.length === 0)) && (
        <div className="absolute inset-0 racing-stripes-subtle opacity-30 pointer-events-none z-0"></div>
      )}
    </div>
  )
}
