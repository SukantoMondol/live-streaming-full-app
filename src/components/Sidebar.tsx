import React from 'react'
import { useVideoStore } from '../store/videoStore'

const Sidebar: React.FC = () => {
  const { videos, setCurrentVideo } = useVideoStore()

  return (
    <div className="w-80">
      <h3>Videos</h3>
      <div>
        {videos.map((video) => (
          <div key={video.id} onClick={() => setCurrentVideo(video)}>
            {video.title}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Sidebar