import React from 'react';

interface AgentInfoScreenProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const AgentInfoScreen: React.FC<AgentInfoScreenProps> = ({ onNavigate: _onNavigate, onBack }) => {
  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #D4F4DD 0%, #E8D5FF 100%)'
      }}
    >
      {/* Header */}
      <div className="pt-12 px-6 pb-4">
        <div className="flex items-center justify-between">
          {/* Back Button */}
          <button
            onClick={onBack}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
          {/* Title */}
          <h1 className="text-black text-lg font-bold">My Agent</h1>
          
          {/* Customer Support Icon */}
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="white"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-8">
        {/* Profile Picture */}
        <div className="flex justify-center mb-6">
          <div className="w-32 h-32 rounded-full overflow-hidden">
            <img 
              src="/user.jpg" 
              alt="Agent Profile" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Agency Name */}
        <div className="text-center mb-4">
          <h2 className="text-black text-xl font-bold">World Agency</h2>
        </div>

        {/* Description Text */}
        <div className="text-center mb-8 px-4">
          <p className="text-black text-sm leading-relaxed">
            You have already become a member of the [World Agency]. Please contact official customer service or the agency leader if you have any problems
          </p>
        </div>

        {/* Contact Cards */}
        <div className="space-y-4">
          {/* Agent WorldLive ID Card */}
          <div 
            className="w-full rounded-2xl p-6"
            style={{
              background: 'linear-gradient(90deg, #87CEEB 0%, #DDA0DD 100%)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-black text-lg font-bold mb-2">Agent WorldLive ID</h3>
                <p className="text-black text-base">ID: 3236586</p>
              </div>
              <button className="w-8 h-8 bg-white/30 rounded-lg flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" fill="black"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Agent WhatsApp Card */}
          <div 
            className="w-full rounded-2xl p-6"
            style={{
              background: 'linear-gradient(90deg, #FFB6C1 0%, #DDA0DD 100%)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-black text-lg font-bold mb-2">Agent WhatsApp</h3>
                <p className="text-black text-base">+91 32365865</p>
              </div>
              <button className="w-8 h-8 bg-white/30 rounded-lg flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" fill="black"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentInfoScreen;