import React from 'react';

interface ConnectingScreenProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const ConnectingScreen: React.FC<ConnectingScreenProps> = ({ onNavigate, onBack }) => {
  return (
    <div className="w-full min-h-screen flex flex-col relative overflow-hidden bg-neutral-900 text-white">
      {/* Decorative background stars */}
      <svg className="absolute -top-10 right-4 opacity-20" width="220" height="220" viewBox="0 0 220 220" fill="none">
        <path d="M110 0l23 68h72l-58 42 22 68-59-42-59 42 22-68-58-42h72L110 0z" fill="#ffffff"/>
      </svg>
      <svg className="absolute bottom-24 left-[-40px] opacity-15" width="260" height="260" viewBox="0 0 220 220" fill="none">
        <path d="M110 0l23 68h72l-58 42 22 68-59-42-59 42 22-68-58-42h72L110 0z" fill="#ffffff"/>
      </svg>
      <svg className="absolute -bottom-28 right-8 opacity-10" width="320" height="320" viewBox="0 0 220 220" fill="none">
        <path d="M110 0l23 68h72l-58 42 22 68-59-42-59 42 22-68-58-42h72L110 0z" fill="#ffffff"/>
      </svg>

      {/* Header */}
      <div className="px-6 pt-2 pb-6 z-10 flex items-center justify-between">
        <button onClick={onBack} className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h1 className="text-xl font-extrabold">Random Video Call</h1>
        <div className="w-9 h-9" />
      </div>

      {/* Avatars + hearts */}
      <div className="flex items-center justify-center space-x-6 mt-6 z-10">
        {/* Left avatar */}
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-4 border-amber-400 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1603415526960-f7e0328d13cd?q=80&w=200&auto=format&fit=crop"
              alt="caller-left"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Hearts */}
        <div className="flex items-center space-x-1">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="#FF3B30">
            <path d="M12.001 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 4 4 6.5 4c1.74 0 3.41 1.01 4.22 2.53C11.09 5.01 12.76 4 14.5 4 17 4 19 6 19 8.5c0 3.78-3.4 6.86-8.55 11.54l-1.449 1.31z"/>
          </svg>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#FF3B30" className="opacity-80">
            <path d="M12.001 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 6 4 4 6.5 4c1.74 0 3.41 1.01 4.22 2.53C11.09 5.01 12.76 4 14.5 4 17 4 19 6 19 8.5c0 3.78-3.4 6.86-8.55 11.54l-1.449 1.31z"/>
          </svg>
        </div>

        {/* Right avatar */}
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-4 border-amber-400 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop"
              alt="caller-right"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Random match text */}
      <div className="mt-10 text-center z-10">
        <p className="text-xl font-extrabold">Random match</p>
        <p className="text-xs text-neutral-300 mt-2 max-w-xs mx-auto leading-relaxed">
          You're now been matched with another beautiful that might interest you.
        </p>
      </div>

      {/* Connecting and call button */}
      <div className="mt-16 flex flex-col items-center z-10">
        <p className="text-lg font-extrabold tracking-wide">Connecting...</p>
        <button
          onClick={() => onNavigate?.('end-call')}
          className="mt-8 w-16 h-16 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-900/40"
          aria-label="End call"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M6.62 10.79a15.05 15.05 0 0 1 10.76 0c.42.17.62.64.46 1.06l-1.03 2.66a.825.825 0 0 1-1.03.49 11.36 11.36 0 0 0-7.56 0 .825.825 0 0 1-1.03-.49l-1.03-2.66a.84.84 0 0 1 .46-1.06z" fill="#ffffff"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ConnectingScreen;
