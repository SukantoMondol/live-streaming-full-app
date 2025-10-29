import React, { useState } from 'react';

interface InviteHostScreenProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const InviteHostScreen: React.FC<InviteHostScreenProps> = ({ onNavigate, onBack }) => {
  const [inviterId, setInviterId] = useState('');
  const [showRules, setShowRules] = useState(false);

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #E8F8F0 0%, #E8D5FF 50%, #F5F0FF 100%)'
      }}
    >
      {/* Header */}
      <div className="pt-12 px-6 pb-4 relative z-10">
        <div className="flex items-center justify-between">
          {/* Back Button */}
          <button
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
          {/* Title */}
          <h1 className="text-black text-lg font-semibold">Invite Host</h1>
          
          {/* Empty space */}
          <div className="w-8 h-8" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-6 pb-32 overflow-y-auto relative">
        {/* Avatars Section with decorative elements */}
        <div className="relative mb-4">
          {/* Decorative coins with $ symbol */}
          <div className="absolute top-4 right-24 text-yellow-500 font-bold" style={{ fontSize: '28px' }}>💵</div>
          <div className="absolute top-10 right-8 text-yellow-500 font-bold" style={{ fontSize: '24px' }}>💵</div>
          <div className="absolute top-16 right-32 text-yellow-500 font-bold" style={{ fontSize: '32px' }}>💵</div>
          <div className="absolute top-6 left-8 text-yellow-500 font-bold" style={{ fontSize: '24px' }}>💵</div>
          
          {/* Purple diamonds */}
          <div className="absolute top-8 right-16 text-purple-500 text-2xl">💎</div>
          <div className="absolute top-22 left-12 text-purple-500 text-xl">💎</div>
          <div className="absolute top-14 left-24 text-purple-500 text-2xl">💎</div>
          
          {/* Confetti shapes */}
          <div className="absolute top-12 right-28 w-3 h-3 bg-yellow-400 transform rotate-45 rounded-sm"></div>
          <div className="absolute top-16 left-16 w-2 h-2 bg-pink-400 transform rotate-45 rounded-sm"></div>
          <div className="absolute top-20 right-12 w-2 h-2 bg-blue-400 transform rotate-45 rounded-sm"></div>
          <div className="absolute top-24 left-28 w-3 h-3 bg-yellow-300 transform rotate-45 rounded-sm"></div>
          
          {/* Avatars Image */}
          <div className="flex justify-center items-center pt-6 pb-2">
            <img 
              src="/invest.png" 
              alt="Friends avatars" 
              className="w-auto h-44 object-contain"
            />
          </div>

          {/* Rules Button */}
          <div className="flex justify-end mt-2 pr-2">
            <button
              onClick={() => setShowRules(true)}
              className="px-4 py-2 rounded-full shadow-md text-sm font-semibold text-white"
              style={{
                background: 'linear-gradient(90deg, #9B59B6 0%, #8E44AD 100%)'
              }}
            >
              Rules
            </button>
          </div>
        </div>

        {/* Host Invitation Banner */}
        <div 
          className="w-full mb-4 py-3 rounded-xl text-center shadow-sm"
          style={{
            background: 'linear-gradient(90deg, #E8D5FF 0%, #F5E8FF 100%)'
          }}
        >
          <h2 className="text-black text-lg font-semibold">Host Invitation</h2>
        </div>

        {/* Inviter ID Input Section */}
        <div className="bg-white rounded-2xl p-6 mb-4 shadow-lg">
          <p className="text-orange-500 text-sm font-medium mb-3">Enter the inviter's ID</p>
          <input
            type="text"
            placeholder="Please enter the inviter ID"
            value={inviterId}
            onChange={(e) => setInviterId(e.target.value)}
            className="w-full h-12 rounded-xl px-4 bg-gray-100 text-black placeholder-gray-500 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          <button
            className="w-full py-3 rounded-xl text-white font-semibold"
            style={{
              background: 'linear-gradient(90deg, #4A90E2 0%, #FF6B9D 100%)'
            }}
          >
            Send
          </button>
        </div>

        {/* Invitation Statistics Section */}
        <div className="bg-white rounded-2xl p-6 mb-4 shadow-lg">
          <div className="flex justify-around">
            <div className="text-center">
              <p className="text-black text-2xl font-bold mb-1">0</p>
              <p className="text-gray-600 text-xs">Total Inviter</p>
            </div>
            <div className="text-center">
              <p className="text-black text-2xl font-bold mb-1">0</p>
              <p className="text-gray-600 text-xs">Pending</p>
            </div>
            <div className="text-center">
              <p className="text-black text-2xl font-bold mb-1">0</p>
              <p className="text-gray-600 text-xs">Accepted</p>
            </div>
          </div>
        </div>

        {/* My Invitations Section */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-black text-lg font-bold text-center mb-4">My Invitations</h3>
          <p className="text-gray-400 text-center text-sm">You haven't invited anyone yet</p>
        </div>
      </div>

      {/* Bottom Invite Now Button */}
      <div className="fixed bottom-0 left-0 right-0 w-full px-6 py-4 safe-area-inset-bottom" style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}>
        <button
          onClick={() => onNavigate?.('invite')}
          className="w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg"
          style={{
            background: 'linear-gradient(90deg, #90EE90 0%, #98FB98 100%)'
          }}
        >
          Invite Now
        </button>
      </div>

      {/* Rules Overlay */}
      {showRules && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
          <div className="bg-gray-800 rounded-2xl p-6 max-w-sm w-full">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white text-xl font-bold">Rules</h2>
              <button
                onClick={() => setShowRules(false)}
                className="text-white"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <span className="text-purple-400 font-bold">1.</span>
                <p className="text-white text-sm">Sent invitation to your Friend</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-purple-400 font-bold">2.</span>
                <p className="text-white text-sm">Download Application from your reference and create account</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-purple-400 font-bold">3.</span>
                <p className="text-white text-sm">On first 5 recharge Diamond you got up-to 5% of diamond which they recharge</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InviteHostScreen;
