import React from 'react';

interface JoinAgencyScreenProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const JoinAgencyScreen: React.FC<JoinAgencyScreenProps> = ({ onNavigate, onBack }) => {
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

      {/* Available users grid */}
      <div className="flex-1 px-6 py-8 z-10">
        <div className="text-center mb-8">
          <p className="text-lg font-semibold text-neutral-300">Choose someone to call</p>
          <p className="text-sm text-neutral-400 mt-2">Tap on any profile to start a video call</p>
        </div>

        {/* Grid of small profile pictures */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { id: 1, name: "Sarah", img: "https://images.unsplash.com/photo-1494790108755-2616b612b786?q=80&w=200&auto=format&fit=crop" },
            { id: 2, name: "Mike", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop" },
            { id: 3, name: "Emma", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop" },
            { id: 4, name: "Alex", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop" },
            { id: 5, name: "Lisa", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop" },
            { id: 6, name: "John", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop" },
            { id: 7, name: "Anna", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop" },
            { id: 8, name: "Tom", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop" },
            { id: 9, name: "Kate", img: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=200&auto=format&fit=crop" }
          ].map((user) => (
            <button
              key={user.id}
              onClick={() => onNavigate?.('connecting')}
              className="flex flex-col items-center space-y-2 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
            >
              <div className="w-16 h-16 rounded-full border-2 border-amber-400 overflow-hidden">
                <img
                  src={user.img}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-sm font-medium text-white">{user.name}</span>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-green-400">Online</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JoinAgencyScreen;