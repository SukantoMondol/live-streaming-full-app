# Video Streaming App

A modern video streaming application built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- 🎥 **Video Player**: Custom video player with full controls
- 🔍 **Search**: Real-time video search functionality
- 📱 **Responsive**: Mobile-first responsive design
- 🎨 **Modern UI**: Beautiful dark theme with smooth animations
- ⚡ **Fast**: Built with Vite for lightning-fast development
- 🎭 **Animations**: Smooth transitions with Framer Motion

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Zustand** - State management
- **Video.js** - Video player
- **HLS.js** - Video streaming
- **Lucide React** - Icons

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to `http://localhost:3000`

## Project Structure

```
src/
├── components/          # React components
│   ├── VideoPlayer.tsx  # Main video player
│   ├── Sidebar.tsx      # Video list sidebar
│   └── Header.tsx       # App header
├── store/              # State management
│   └── videoStore.ts   # Zustand store
├── types/              # TypeScript types
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
└── assets/             # Static assets
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features Overview

### Video Player
- Play/pause controls
- Volume control
- Progress bar with seeking
- Fullscreen support
- Keyboard shortcuts
- Quality selection (ready for implementation)

### Sidebar
- Video list with thumbnails
- Search functionality
- Category filtering
- View counts and duration
- Smooth animations

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly controls
- Adaptive layouts

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your primary colors
      },
      dark: {
        // Your dark theme colors
      }
    }
  }
}
```

### Adding Videos
Update the mock data in `src/store/videoStore.ts`:

```typescript
const mockVideos: Video[] = [
  {
    id: 'unique-id',
    title: 'Video Title',
    description: 'Video description',
    thumbnail: 'thumbnail-url',
    duration: 'MM:SS',
    url: 'video-url',
    category: 'Category',
    views: 123456,
    uploadDate: 'YYYY-MM-DD'
  }
]
```

## Future Enhancements

- [ ] User authentication
- [ ] Playlists and favorites
- [ ] Comments system
- [ ] Live streaming support
- [ ] Video upload functionality
- [ ] Advanced video analytics
- [ ] PWA support
- [ ] Offline video caching

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for your own video streaming applications!
# streaming
# live-streaming-full-app
