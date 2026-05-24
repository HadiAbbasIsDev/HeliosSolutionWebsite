"use client"

import * as React from "react"
import Image, { StaticImageData } from "next/image"

interface PlayableImageProps {
  src: StaticImageData
  alt: string
  audioSrc?: string
}

export function PlayableImage({ src, alt, audioSrc }: PlayableImageProps) {
  const audioRef = React.useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = React.useState(false)

  // Cleanup on unmount
  React.useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
      }
    }
  }, [])

  const toggleAudio = () => {
    if (!audioSrc) return
    
    if (!audioRef.current) {
      audioRef.current = new Audio(audioSrc)
      audioRef.current.onended = () => setIsPlaying(false)
    }

    if (isPlaying) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      setIsPlaying(false)
    } else {
      audioRef.current.play()
      setIsPlaying(true)
    }
  }

  return (
    <div 
      className={`relative w-56 h-56 md:w-72 md:h-72 mb-8 rounded-2xl overflow-hidden shadow-lg transition-transform duration-500 group-hover:-translate-y-2 ${audioSrc ? 'cursor-pointer' : ''}`}
      onClick={toggleAudio}
    >
      <Image 
        src={src} 
        alt={alt} 
        fill 
        className={`object-cover transition-all duration-500 ${isPlaying ? 'grayscale-0 scale-105' : 'grayscale group-hover:grayscale-0'}`} 
      />
      {isPlaying && (
         <div className="absolute inset-0 border-4 border-primary rounded-2xl animate-pulse pointer-events-none" />
      )}
    </div>
  )
}
