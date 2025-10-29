import React, { useRef, useEffect } from 'react'
import { useVideoStore } from '../store/videoStore'

const VideoPlayer: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const { currentVideo, isPlaying, volume, togglePlay } = useVideoStore()

  useEffect(() => {
    const video = videoRef.current
    if (!video || !currentVideo) return

    video.src = currentVideo.url
    video.volume = volume

    if (isPlaying) {
      video.play()
    } else {
      video.pause()
    }
  }, [currentVideo, isPlaying, volume])

  if (!currentVideo) return null

  return (
    <div className="w-full h-full bg-black">
      <video
        ref={videoRef}
        className="w-full h-full"
        onClick={togglePlay}
      />
    </div>
  )
}

export default VideoPlayer