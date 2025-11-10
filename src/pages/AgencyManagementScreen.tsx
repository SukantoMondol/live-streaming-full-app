import React, { useState } from 'react';

interface AgencyManagementScreenProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const AgencyManagementScreen: React.FC<AgencyManagementScreenProps> = ({ onNavigate: _onNavigate, onBack }) => {
  const [activeTab, setActiveTab] = useState('SUMMARY');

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
          <h1 className="text-black text-lg font-bold">Agency Management</h1>
          
          {/* Empty space for balance */}
          <div className="w-8"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pb-20 overflow-y-auto">
        {/* User/Agency Profile Card */}
        <div 
          className="w-full rounded-2xl p-6 mb-6"
          style={{
            background: 'linear-gradient(135deg, #A8F5A8 0%, #90EE90 100%)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
          }}
        >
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
                <span className="text-xs bg-purple-500 text-white px-2 py-1 rounded-full">Agency</span>
              </div>
              <p className="text-black text-sm mb-4">ID: 10207604</p>
              
              {/* Support Row */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                      <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 8H16c-.8 0-1.54.37-2.01.99L12 11l-1.99-2.01A2.5 2.5 0 0 0 8 8H5.46c-.8 0-1.54.37-2.01.99L1 14.5V22h2v-6h2.5l2.54-7.63A1.5 1.5 0 0 1 9.46 8H12c.8 0 1.54.37 2.01.99L16 11l1.99-2.01A2.5 2.5 0 0 1 20.54 8H22c.8 0 1.54.37 2.01.99L26.5 16H29v6h2z"/>
                    </svg>
                  </div>
                  <span className="text-black text-sm">Support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded-full overflow-hidden">
                    <img src="/user.jpg" alt="World" className="w-full h-full object-cover"/>
                  </div>
                  <span className="text-black text-sm">World</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M9 18l6-6-6-6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              
              {/* Agency Level Row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <span className="text-black text-sm">My Agency Level</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-black text-sm font-bold">A:16%</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M9 18l6-6-6-6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Invite Creator & Agency Card */}
        <div className="w-full bg-white rounded-2xl p-6 mb-6 shadow-lg">
          <h3 className="text-black text-lg font-bold text-center mb-4">Invite Creator& Agency</h3>
          
          {/* Invite Host Row */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-black text-sm">Number of Host</span>
            <div className="flex items-center space-x-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 18l6-6-6-6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <button 
                className="px-4 py-2 rounded-lg text-white text-sm font-semibold"
                style={{ background: '#FF8C00' }}
              >
                Invite Host
              </button>
            </div>
          </div>
          
          {/* Invite Sub Agent Row */}
          <div className="flex items-center justify-between">
            <span className="text-black text-sm">Number of Sub agent</span>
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
          {['SUMMARY', 'Host', 'Sub AGENCY', 'MINE'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-2 rounded-lg text-sm font-semibold ${
                activeTab === tab 
                  ? 'bg-purple-500 text-white' 
                  : 'bg-white text-black'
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
                <span className="text-black text-sm">Total Bonus:</span>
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
                <span className="text-black text-sm">0 0</span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-black text-xs">Details</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18l6-6-6-6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>

            {/* Reward Cards */}
            {/* Reward 1 - Host Commission */}
            <div 
              className="w-full rounded-lg p-4"
              style={{ background: '#FFFACD' }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-orange-500 text-sm font-bold">Reward 1</span>
                  <span className="text-black text-sm">HostCommission</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="black" strokeWidth="2"/>
                    <circle cx="12" cy="12" r="3" stroke="black" strokeWidth="2"/>
                  </svg>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-black text-sm">Commission</span>
                <div className="flex items-center space-x-2">
                  <span className="text-black text-sm font-bold">6%</span>
                  <div className="flex items-center space-x-1">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700">
                      <circle cx="12" cy="12" r="10"/>
                      <path d="M12 6v6l4 2" stroke="#FF8C00" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    <span className="text-black text-sm">0</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Reward 2 - Agent Commission */}
            <div 
              className="w-full rounded-lg p-4"
              style={{ background: '#E6F3FF' }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-blue-500 text-sm font-bold">Reward 2</span>
                  <span className="text-black text-sm">Agent Commission</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="black" strokeWidth="2"/>
                    <circle cx="12" cy="12" r="3" stroke="black" strokeWidth="2"/>
                  </svg>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-black text-sm">Commission</span>
                <div className="flex items-center space-x-2">
                  <span className="text-black text-sm font-bold">6%</span>
                  <div className="flex items-center space-x-1">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700">
                      <circle cx="12" cy="12" r="10"/>
                      <path d="M12 6v6l4 2" stroke="#FF8C00" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    <span className="text-black text-sm">0</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Reward Total Commission */}
            <div 
              className="w-full rounded-lg p-4"
              style={{ background: '#FFE4E1' }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-red-500 text-sm font-bold">Reward</span>
                <span className="text-black text-sm">Total Commission</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2" stroke="#FF8C00" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <span className="text-black text-sm">Earned</span>
                <span className="text-black text-lg font-bold">1,917.32</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgencyManagementScreen;