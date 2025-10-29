import React from 'react'

interface HeaderProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const Header: React.FC<HeaderProps> = ({ onNavigate, onBack }) => {
  return (
    <div className="flex items-center justify-between px-6 pt-8 pb-4 mb-4">
      {/* Back Button or Logo */}
      {onBack ? (
        <button
          onClick={onBack}
          className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      ) : (
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
          <span className="text-purple-600 font-bold text-lg">W</span>
        </div>
      )}

      {/* Icons */}
      <div className="flex items-center gap-2">
        {/* Search Icon - Magnifying Glass with gradient colors */}
        <button
          onClick={() => onNavigate?.('search')}
          style={{
            width: 42,
            height: 35,
            borderRadius: 7,
            background: "#463250",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "inset 0 1px 4px rgba(255,255,255,0.25), inset 0 1px 4px rgba(255,255,255,0.25)",
          }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <defs>
              <linearGradient id="searchGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8A2BE2" />
                <stop offset="50%" stopColor="#FF42A5" />
                <stop offset="100%" stopColor="#FF8C42" />
              </linearGradient>
            </defs>
            <circle cx="11" cy="11" r="8" fill="url(#searchGradient)" stroke="url(#searchGradient)" strokeWidth="2"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="m21 21-4.35-4.35" stroke="#000000"/>
            <circle cx="11" cy="11" r="6" fill="#DCDCDC" opacity="0.8"/>
          </svg>
        </button>
        
        {/* Trophy Icon with gradient colors */}
        <button
          style={{
            width: 42,
            height: 35,
            borderRadius: 7,
            background: "#463250",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "inset 0 1px 4px rgba(255,255,255,0.25), inset 0 1px 4px rgba(255,255,255,0.25)",
          }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <defs>
              <linearGradient id="trophyGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#FF42A5" />
                <stop offset="100%" stopColor="#8A2BE2" />
              </linearGradient>
            </defs>
            <path d="M8 6h8l-1 8H9l-1-8z" fill="url(#trophyGradient)" stroke="url(#trophyGradient)" strokeWidth="1"/>
            <path d="M6 8l2-2" stroke="url(#trophyGradient)" strokeWidth="2" fill="none"/>
            <path d="M18 8l-2-2" stroke="url(#trophyGradient)" strokeWidth="2" fill="none"/>
            <rect x="6" y="14" width="12" height="2" fill="#323232"/>
            <path d="M12 9l1.5 3h3l-2.5 2 1 3-2.5-2-2.5 2 1-3-2.5-2h3z" fill="#FFFFFF"/>
          </svg>
        </button>
      </div>
    </div>
  )
}

export default Header
