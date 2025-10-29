import React, { useState } from 'react';
import FooterBar from '../components/FooterBar';

interface VIPPageProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

type PrivilegeItem = {
  id: number;
  name: string;
  bg: string;
  border: string;
  icon?: string;
  custom?: React.ReactElement;
};

const VIPPage: React.FC<VIPPageProps> = ({ onNavigate, onBack }) => {
  const [activeTab, setActiveTab] = useState('Diamond VIP');

  // Normal VIP privileges
  const normalVIPPrivileges: PrivilegeItem[] = [
    { id: 1, name: 'VIP Level', icon: '💎', bg: 'bg-blue-900/50', border: 'border-blue-700/50' },
    { id: 2, name: 'Vip Avatar', icon: '👑', bg: 'bg-blue-900/50', border: 'border-blue-700/50' },
    { id: 3, name: 'SVIPS Entry Permit', icon: '🎫', bg: 'bg-blue-900/50', border: 'border-blue-700/50' },
    { id: 4, name: 'Satisfied Bubble', icon: '💬', bg: 'bg-blue-900/50', border: 'border-blue-700/50' },
    { id: 5, name: 'Gold Ghost', icon: '👻', bg: 'bg-blue-900/50', border: 'border-blue-700/50' },
    { id: 6, name: 'VIP Medal I', icon: '🏅', bg: 'bg-blue-900/50', border: 'border-blue-700/50' },
    { id: 7, name: 'VIP1 avatar frame', icon: '🖼️', bg: 'bg-blue-900/50', border: 'border-blue-700/50' },
    { id: 8, name: 'VIP1 vehicle', icon: '🐴', bg: 'bg-blue-900/50', border: 'border-blue-700/50' },
    { id: 9, name: 'VIP Medal I', icon: '🏅', bg: 'bg-blue-900/50', border: 'border-blue-700/50' },
  ];

  // Super VIP privileges
  const superVIPPrivileges: PrivilegeItem[] = [
    { 
      id: 1, 
      name: 'VIP Level', 
      custom: (
        <div className="w-full h-full flex items-center justify-center bg-red-600 rounded-lg">
          <div className="text-center">
            <div className="text-2xl mb-1">💎</div>
            <div className="text-yellow-400 font-bold text-xs">VIP</div>
          </div>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
    { 
      id: 2, 
      name: 'Vip Avatar', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg, #FFD700 0%, #9B59B6 100%)' }}>
          <div className="w-3/4 h-3/4 rounded-full border-4 border-yellow-300 shadow-lg"></div>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
    { 
      id: 3, 
      name: 'SVIP5 Entry Permit', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg" style={{ background: 'linear-gradient(90deg, #FFD700 0%, #FF8C00 100%)' }}>
          <div className="w-full h-1/2 border-2 border-yellow-300"></div>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
    { 
      id: 4, 
      name: 'Satisfied Bubble', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg, #4A90E2 0%, #9B59B6 100%)' }}>
          <div className="w-3/4 h-2/3 rounded-lg border-2 border-blue-300"></div>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
    { 
      id: 5, 
      name: 'Lion King', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg bg-yellow-900/50">
          <span className="text-4xl">🐅</span>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
    { 
      id: 6, 
      name: 'VIP Medal 1', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg bg-gradient-to-br from-slate-500 to-blue-500">
          <div className="text-center">
            <div className="text-xl">👑</div>
            <div className="text-blue-300 font-bold text-xs mt-1">VIP2</div>
          </div>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
    { 
      id: 7, 
      name: 'VIP2 avatar frame', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg, #FFB6C1 0%, #9B59B6 100%)' }}>
          <div className="w-3/4 h-3/4 rounded-full border-4 border-pink-300 shadow-lg"></div>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
    { 
      id: 8, 
      name: 'VIP2 vehicle', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg, #87CEEB 0%, #4A90E2 100%)' }}>
          <span className="text-4xl">🦌</span>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
    { 
      id: 9, 
      name: 'VIP Medal 1', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg, #90EE90 0%, #228B22 100%)' }}>
          <div className="text-3xl">💎</div>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
  ];

  // Diamond VIP privileges
  const diamondVIPPrivileges: PrivilegeItem[] = [
    { 
      id: 1, 
      name: 'VIP Level', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg, #9B59B6 0%, #8E44AD 100%)' }}>
          <div className="text-center">
            <div className="text-2xl mb-1">💎</div>
            <div className="text-white font-bold text-xs">VIP</div>
          </div>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
    { 
      id: 2, 
      name: 'Vip Avatar', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFB6C1 100%)' }}>
          <div className="w-3/4 h-3/4 rounded-full border-4 border-red-400 shadow-lg"></div>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
    { 
      id: 3, 
      name: 'SVIPS Entry Permit', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg bg-black/80 border-2 border-yellow-400">
          <div className="text-white text-xs font-semibold">the room</div>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
    { 
      id: 4, 
      name: 'Satisfied Bubble', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg, #4A90E2 0%, #3498DB 100%)' }}>
          <div className="w-4/5 h-3/4 rounded-lg border-2 border-yellow-400 transform rotate-3"></div>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
    { 
      id: 5, 
      name: 'Rocket', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)' }}>
          <span className="text-4xl">🚀</span>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
    { 
      id: 6, 
      name: 'VIP Medal I', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)' }}>
          <div className="text-center relative">
            <div className="text-xl mb-1">👑</div>
            <div className="text-red-600 font-bold text-xs bg-white/80 px-1 rounded">VIP3</div>
          </div>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
    { 
      id: 7, 
      name: 'VIP3 avatar frame', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg, #4A90E2 0%, #9B59B6 100%)' }}>
          <div className="w-3/4 h-3/4 rounded-full border-4 border-blue-300 shadow-lg" style={{ boxShadow: '0 0 20px rgba(156, 39, 176, 0.8)' }}></div>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
    { 
      id: 8, 
      name: 'VIP3 vehicle', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg, #4A90E2 0%, #9B59B6 100%)' }}>
          <span className="text-4xl">🐉</span>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
    { 
      id: 9, 
      name: 'VIP Medal 1', 
      custom: (
        <div className="w-full h-full flex items-center justify-center rounded-lg" style={{ background: 'linear-gradient(135deg, #9B59B6 0%, #4A90E2 100%)' }}>
          <div className="text-3xl">🛡️</div>
        </div>
      ), 
      bg: 'bg-blue-900/50', 
      border: 'border-blue-700/50' 
    },
  ];

  const getPrivileges = (): PrivilegeItem[] => {
    if (activeTab === 'Diamond VIP') return diamondVIPPrivileges;
    if (activeTab === 'Super VIP') return superVIPPrivileges;
    return normalVIPPrivileges;
  };

  const getVIPLevel = () => {
    if (activeTab === 'Diamond VIP') return 'Vip 3';
    if (activeTab === 'Super VIP') return 'Vip 2';
    return 'Vip 1';
  };

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: activeTab === 'Super VIP' 
          ? 'linear-gradient(180deg, #3D2B1E 0%, #2A1A0F 50%, #1A0F08 100%)'
          : activeTab === 'Diamond VIP'
          ? 'linear-gradient(180deg, #2D1B4E 0%, #1A0F3D 50%, #0D0820 100%)'
          : 'linear-gradient(180deg, #2D1B4E 0%, #1A0F3D 50%, #0D0820 100%)'
      }}
    >
      {/* Decorative glowing patterns */}
      <svg className="absolute top-20 right-10 opacity-20" width="200" height="200" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="80" stroke="#9B59B6" strokeWidth="2" opacity="0.5"/>
        <circle cx="100" cy="100" r="50" stroke="#4A90E2" strokeWidth="2" opacity="0.3"/>
      </svg>
      <svg className="absolute bottom-40 left-5 opacity-15" width="150" height="150" viewBox="0 0 150 150" fill="none">
        <polygon points="75,10 135,70 75,130 15,70" stroke="#9B59B6" strokeWidth="2" opacity="0.4"/>
      </svg>

      {/* Header */}
      <div className="pt-12 px-6 pb-4 relative z-10">
        <div className="flex items-center justify-between mb-6">
          {/* Back Button */}
          <button
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
          {/* Title */}
          <h1 className="text-white text-2xl font-bold">VIP</h1>
          
          {/* Empty space */}
          <div className="w-8 h-8" />
        </div>

        {/* VIP Tier Navigation Tabs */}
        <div className="flex gap-6 mb-6">
          <button
            onClick={() => setActiveTab('Normal VIP')}
            className="relative"
          >
            <span className={`text-white text-sm font-medium ${
              activeTab === 'Normal VIP' ? 'font-semibold' : ''
            }`}>
              Normal VIP
            </span>
            {activeTab === 'Normal VIP' && (
              <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-white"></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab('Super VIP')}
            className="relative"
          >
            <span className={`text-white text-sm font-medium ${
              activeTab === 'Super VIP' ? 'font-semibold' : ''
            }`}>
              Super VIP
            </span>
            {activeTab === 'Super VIP' && (
              <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-white"></div>
            )}
          </button>
          <button
            onClick={() => setActiveTab('Diamond VIP')}
            className="relative"
          >
            <span className={`text-white text-sm font-medium ${
              activeTab === 'Diamond VIP' ? 'font-semibold' : ''
            }`}>
              Diamond VIP
            </span>
            {activeTab === 'Diamond VIP' && (
              <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-white"></div>
            )}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-6 pb-24 overflow-y-auto">
        {/* Current VIP Status Display */}
        <div className="flex flex-col items-center mb-6">
          {/* Large VIP Emblem/Crest */}
          <div className="relative mb-4">
            {/* Glowing circular platform */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className={`w-40 h-40 rounded-full border-4 ${
                activeTab === 'Super VIP' ? 'border-yellow-400/30' : 
                activeTab === 'Diamond VIP' ? 'border-blue-400/30' : 
                'border-purple-400/30'
              } animate-pulse`}></div>
              <div className={`absolute w-32 h-32 rounded-full border-2 ${
                activeTab === 'Super VIP' ? 'border-yellow-400/20' : 
                activeTab === 'Diamond VIP' ? 'border-blue-400/20' : 
                'border-blue-400/20'
              }`}></div>
            </div>
            
            {/* Emblem based on VIP tier */}
            <div className="relative z-10 flex items-center justify-center">
              {activeTab === 'Diamond VIP' ? (
                // Diamond VIP Emblem: Pink/purple diamond with golden shield, wings, and crown
                <div className="relative w-36 h-36 flex items-center justify-center">
                  {/* Golden Shield Background */}
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 rounded-lg shadow-2xl" style={{ clipPath: 'polygon(50% 10%, 80% 20%, 100% 50%, 80% 80%, 50% 100%, 20% 80%, 0% 50%, 20% 20%)' }}></div>
                  {/* Left Golden Wing */}
                  <svg className="absolute -left-10 top-1/2 transform -translate-y-1/2 w-24 h-24 z-0" viewBox="0 0 64 64" fill="none">
                    <path d="M32 32 L10 20 L20 32 L10 44 Z" fill="#FFD700" opacity="0.9"/>
                  </svg>
                  {/* Right Golden Wing */}
                  <svg className="absolute -right-10 top-1/2 transform -translate-y-1/2 w-24 h-24 z-0" viewBox="0 0 64 64" fill="none">
                    <path d="M32 32 L54 20 L44 32 L54 44 Z" fill="#FFD700" opacity="0.9"/>
                  </svg>
                  {/* Pink/Purple Diamond */}
                  <div className="relative z-10 w-28 h-28 rounded-lg transform rotate-45 shadow-2xl border-2 border-yellow-300 flex items-center justify-center" style={{ 
                    background: 'linear-gradient(135deg, #FFB6C1 0%, #9B59B6 50%, #8E44AD 100%)',
                    boxShadow: '0 0 30px rgba(156, 39, 176, 0.8), inset 0 0 20px rgba(255, 255, 255, 0.3)'
                  }}>
                    <span className="text-5xl transform -rotate-45" style={{ filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.8))' }}>💎</span>
                  </div>
                  {/* Golden Crown */}
                  <svg className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-14 h-14 z-20" viewBox="0 0 24 24" fill="#FFD700">
                    <path d="M5 16L3 9l3 1.5L9 7l2.5 3.5L15 7l3 3.5L21 9l-2 7H5zm12-4h-2l-1-2-1 2H8l1-3 2-2 1 2 2 2 1 3z"/>
                  </svg>
                </div>
              ) : activeTab === 'Super VIP' ? (
                // Super VIP Emblem: Red diamond with wings and crown
                <div className="relative w-32 h-32 flex items-center justify-center">
                  {/* Left Wing */}
                  <svg className="absolute -left-8 top-1/2 transform -translate-y-1/2 w-20 h-20" viewBox="0 0 64 64" fill="none">
                    <path d="M32 32 L10 20 L20 32 L10 44 Z" fill="#C0C0C0" opacity="0.8"/>
                  </svg>
                  {/* Right Wing */}
                  <svg className="absolute -right-8 top-1/2 transform -translate-y-1/2 w-20 h-20" viewBox="0 0 64 64" fill="none">
                    <path d="M32 32 L54 20 L44 32 L54 44 Z" fill="#C0C0C0" opacity="0.8"/>
                  </svg>
                  {/* Red Diamond */}
                  <div className="relative z-10 w-24 h-24 bg-red-600 rounded-lg transform rotate-45 shadow-2xl border-2 border-yellow-400 flex items-center justify-center">
                    <span className="text-4xl transform -rotate-45">💎</span>
                  </div>
                  {/* Crown */}
                  <svg className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-12 h-12 z-20" viewBox="0 0 24 24" fill="#FFD700">
                    <path d="M5 16L3 9l3 1.5L9 7l2.5 3.5L15 7l3 3.5L21 9l-2 7H5zm12-4h-2l-1-2-1 2H8l1-3 2-2 1 2 2 2 1 3z"/>
                  </svg>
                </div>
              ) : (
                // Normal VIP Emblem
                <div className="w-32 h-32 bg-gradient-to-br from-gray-300 to-blue-400 rounded-lg flex items-center justify-center transform rotate-12 shadow-2xl">
                  <span className="text-6xl">💎</span>
                </div>
              )}
            </div>
          </div>

          {/* VIP Level Label */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-pink-400 text-xl">💎</span>
            <span className="text-white text-lg font-semibold">{getVIPLevel()}</span>
          </div>

          {/* Glowing ring for Super VIP */}
          {activeTab === 'Super VIP' && (
            <div className="w-48 h-48 rounded-full border-2 border-yellow-400/40 mb-4 -mt-32"></div>
          )}

          {/* Call to Action Text */}
          <p className="text-purple-300 text-xs mb-8">Upgrade VIP and Enjoy Exclusive Benefits</p>
        </div>

        {/* Privileges Grid */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {getPrivileges().map((privilege) => (
            <div
              key={privilege.id}
              className={`aspect-square rounded-xl flex flex-col items-center justify-center p-2 ${
                privilege.custom || privilege.icon
                  ? `${privilege.bg || 'bg-blue-900/50'} ${privilege.border || 'border border-blue-700/50'}`
                  : 'bg-blue-900/30 border border-blue-700/30'
              }`}
            >
              {privilege.custom ? (
                privilege.custom
              ) : privilege.icon ? (
                <>
                  <div className="text-4xl mb-2">{privilege.icon}</div>
                  {privilege.name && (
                    <p className="text-white text-xs text-center leading-tight">{privilege.name}</p>
                  )}
                </>
              ) : null}
              {privilege.name && !privilege.custom && !privilege.icon && (
                <p className="text-white text-xs text-center leading-tight">{privilege.name}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="fixed bottom-0 left-0 right-0 w-full px-6 py-4 bg-gradient-to-t from-black/80 to-transparent safe-area-inset-bottom" style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}>
        <div className="flex items-center justify-between">
          <span className="text-white text-sm">Privileges available</span>
          <button
            className="px-6 py-3 rounded-xl font-semibold text-white flex items-center gap-2"
            style={{
              background: 'linear-gradient(90deg, #FFB6C1 0%, #FFD700 100%)'
            }}
          >
            <span className="text-pink-400">💎</span>
            <span>120000</span>
          </button>
        </div>
      </div>

      {/* Footer Bar */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-50">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  );
};

export default VIPPage;

