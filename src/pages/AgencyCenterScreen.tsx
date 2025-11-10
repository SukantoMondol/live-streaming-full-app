import React, { useState } from 'react';

interface AgencyCenterScreenProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const AgencyCenterScreen: React.FC<AgencyCenterScreenProps> = ({ onNavigate, onBack }) => {
  const [activeTab, setActiveTab] = useState('SUMMARY');
  const [showHelpOverlay, setShowHelpOverlay] = useState(true);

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
            className="w-8 h-8 flex items-center justify-center"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
          {/* Title */}
          <h1 className="text-black text-xl font-bold">Agency Center</h1>
          
          {/* Empty space for balance */}
          <div className="w-8"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pb-20 overflow-y-auto">
        {/* User Profile Card */}
        <div className="w-full bg-gray-100 rounded-2xl p-6 mb-6 shadow-lg">
          <div className="flex items-start space-x-4">
            {/* Profile Picture */}
            <div className="w-16 h-16 rounded-full overflow-hidden">
              <img 
                src="/user.jpg" 
                alt="Alexander" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* User Info */}
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h2 className="text-black text-lg font-bold">Alexander</h2>
                <div className="flex items-center space-x-1 bg-purple-500 text-white px-2 py-1 rounded-lg">
                  <span className="text-xs">Agency</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
              </div>
              <div className="flex items-center space-x-2 mb-4">
                <p className="text-black text-sm">ID: 10207604</p>
                <button className="w-4 h-4 bg-gray-300 rounded flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" fill="black"/>
                  </svg>
                </button>
              </div>
              
              {/* Office Admin Row */}
              <button 
                className="w-full flex items-center justify-between mb-2 hover:bg-gray-200 rounded-lg p-2 -m-2 transition-colors"
                onClick={() => onNavigate?.('agent-info')}
              >
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                      <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 8H16c-.8 0-1.54.37-2.01.99L12 11l-1.99-2.01A2.5 2.5 0 0 0 8 8H5.46c-.8 0-1.54.37-2.01.99L1 14.5V22h2v-6h2.5l2.54-7.63A1.5 1.5 0 0 1 9.46 8H12c.8 0 1.54.37 2.01.99L16 11l1.99-2.01A2.5 2.5 0 0 1 20.54 8H22c.8 0 1.54.37 2.01.99L26.5 16H29v6h2z"/>
                    </svg>
                  </div>
                  <span className="text-black text-sm">Office Admin</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded-full overflow-hidden">
                    <img src="/user.jpg" alt="Aisha" className="w-full h-full object-cover"/>
                  </div>
                  <span className="text-black text-sm">عائشة</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M9 18l6-6-6-6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </button>
              
              {/* Face ID Row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <span className="text-black text-sm">Face ID</span>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18l6-6-6-6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Invite Section */}
        <div className="w-full bg-white rounded-2xl p-6 mb-6 shadow-lg">
          <h3 className="text-black text-lg font-bold text-center mb-4">Invite Creator& Agency</h3>
          
          {/* Number of creators */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-black text-sm">2 Number of creators</span>
            <div className="flex items-center space-x-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 18l6-6-6-6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <button 
                className="px-4 py-2 rounded-lg text-white text-sm font-semibold"
                style={{ background: '#FF8C00' }}
                onClick={() => onNavigate?.('invite-host')}
              >
                Invite Creator
              </button>
            </div>
          </div>
          
          {/* Number of creators (Agency) */}
          <div className="flex items-center justify-between">
            <span className="text-black text-sm">5 Number of creators</span>
            <div className="flex items-center space-x-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 18l6-6-6-6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <button 
                className="px-4 py-2 rounded-lg text-white text-sm font-semibold"
                style={{ background: '#32CD32' }}
              >
                Invite Agency
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 mb-6">
          {['SUMMARY', 'CREATOR', 'INVITE AGENCY', 'MYSEIF'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-2 rounded-lg text-sm font-semibold ${
                activeTab === tab 
                  ? 'text-black border-b-2 border-black' 
                  : 'text-gray-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Summary Content */}
        {activeTab === 'SUMMARY' && (
          <div className="space-y-4">
            {/* Total Bonus */}
            <div className="flex items-center justify-between bg-white rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <span className="text-black text-sm">Total Bonus: 0</span>
                <div className="flex items-center space-x-1">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 6v6l4 2" stroke="#FF8C00" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 6v6l4 2" stroke="#FF8C00" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="black" strokeWidth="2"/>
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" stroke="black" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M12 17h.01" stroke="black" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-black text-xs">Details</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18l6-6-6-6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>

            {/* Divide Up */}
            <div className="flex items-center space-x-2 bg-white rounded-lg p-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#8B5CF6">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span className="text-black text-sm">Divide Up</span>
              <span className="text-black text-lg font-bold">1,917,32</span>
            </div>
          </div>
        )}
      </div>

      {/* Help Overlay */}
      {showHelpOverlay && (
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center z-50">
          <div 
            className="w-80 rounded-2xl p-6 mx-4"
            style={{
              background: 'linear-gradient(135deg, #A8F5A8 0%, #90EE90 100%)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
            }}
          >
            <h2 className="text-black text-xl font-bold text-center mb-4">Need help? contact Admin</h2>
            
            {/* Admin Profile */}
            <div className="flex flex-col items-center mb-4">
              <div className="w-20 h-20 rounded-full overflow-hidden mb-3">
                <img 
                  src="/user.jpg" 
                  alt="World" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-black text-lg font-bold">World</h3>
            </div>
            
            {/* Phone Number */}
            <div className="flex items-center justify-center space-x-2 mb-4">
              <span className="text-black text-sm">+44 54546789</span>
              <button className="w-4 h-4 bg-white/30 rounded flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" fill="black"/>
                </svg>
              </button>
            </div>
            
            {/* Support Button */}
            <div className="flex flex-col items-center">
              <button 
                className="w-12 h-12 bg-blue-400 rounded-lg flex items-center justify-center mb-2"
                onClick={() => setShowHelpOverlay(false)}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFD700">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </button>
              <span className="text-black text-sm">Official live Support</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgencyCenterScreen;
