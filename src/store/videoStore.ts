import { create } from 'zustand'

export interface Video {
  id: string
  title: string
  description: string
  thumbnail: string
  duration: string
  url: string
  category: string
  views: number
  uploadDate: string
}

interface VideoStore {
  videos: Video[]
  currentVideo: Video | null
  isPlaying: boolean
  volume: number
  currentTime: number
  duration: number
  playbackRate: number
  isFullscreen: boolean
  setCurrentVideo: (video: Video) => void
  togglePlay: () => void
  setVolume: (volume: number) => void
  setCurrentTime: (time: number) => void
  setDuration: (duration: number) => void
  setPlaybackRate: (rate: number) => void
  toggleFullscreen: () => void
  searchVideos: (query: string) => Video[]
}

// Mock data for development
const mockVideos: Video[] = [
  {
    id: '1',
    title: 'Amazing Nature Documentary',
    description: 'Explore the beauty of nature in this stunning documentary',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    duration: '45:30',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    category: 'Documentary',
    views: 1250000,
    uploadDate: '2024-01-15'
  },
  {
    id: '2',
    title: 'Tech Tutorial: React Advanced',
    description: 'Learn advanced React patterns and best practices',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400',
    duration: '32:15',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    category: 'Education',
    views: 890000,
    uploadDate: '2024-01-20'
  },
  {
    id: '3',
    title: 'Cooking Masterclass',
    description: 'Master the art of cooking with professional techniques',
    thumbnail: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400',
    duration: '28:45',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    category: 'Lifestyle',
    views: 650000,
    uploadDate: '2024-01-25'
  },
  {
    id: '4',
    title: 'Gaming Highlights',
    description: 'Best gaming moments and epic plays',
    thumbnail: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400',
    duration: '15:20',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    category: 'Gaming',
    views: 2100000,
    uploadDate: '2024-01-30'
  }
]

export const useVideoStore = create<VideoStore>((set, get) => ({
  videos: mockVideos,
  currentVideo: null,
  isPlaying: false,
  volume: 1,
  currentTime: 0,
  duration: 0,
  playbackRate: 1,
  isFullscreen: false,

  setCurrentVideo: (video) => set({ currentVideo: video }),
  
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  
  setVolume: (volume) => set({ volume }),
  
  setCurrentTime: (time) => set({ currentTime: time }),
  
  setDuration: (duration) => set({ duration }),
  
  setPlaybackRate: (rate) => set({ playbackRate: rate }),
  
  toggleFullscreen: () => set((state) => ({ isFullscreen: !state.isFullscreen })),
  
  searchVideos: (query) => {
    const videos = get().videos
    return videos.filter(video => 
      video.title.toLowerCase().includes(query.toLowerCase()) ||
      video.description.toLowerCase().includes(query.toLowerCase()) ||
      video.category.toLowerCase().includes(query.toLowerCase())
    )
  }
}))
