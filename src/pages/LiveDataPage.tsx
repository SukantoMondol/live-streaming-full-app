import React from 'react';
import FooterBar from '../components/FooterBar';

interface LiveDataPageProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const LiveDataPage: React.FC<LiveDataPageProps> = ({ onNavigate, onBack }) => {
  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #D4F4DD 0%, #E8D5FF 100%)'
      }}
    >
      {/* Header */}
      <div className="pt-12 px-6 pb-4 relative z-10">
        <div className="flex items-center justify-between">
          <button
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <h1 className="text-black text-lg font-bold">Live Data</h1>
          <div className="w-8 h-8" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-6 pb-32 overflow-y-auto">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <p className="text-gray-600 text-sm mb-2">Total Live Time</p>
            <p className="text-black text-2xl font-bold">24h 30m</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <p className="text-gray-600 text-sm mb-2">Total Viewers</p>
            <p className="text-black text-2xl font-bold">1,234</p>
          </div>
        </div>

        {/* Live Sessions */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
          <h3 className="text-black text-lg font-bold mb-4">Recent Live Sessions</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div>
                <p className="text-black text-sm font-semibold">Live Stream #1</p>
                <p className="text-gray-500 text-xs">2024-01-15 20:00 - 22:30</p>
              </div>
              <div className="text-right">
                <p className="text-black text-sm font-bold">2h 30m</p>
                <p className="text-gray-500 text-xs">456 viewers</p>
              </div>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div>
                <p className="text-black text-sm font-semibold">Live Stream #2</p>
                <p className="text-gray-500 text-xs">2024-01-14 18:00 - 20:15</p>
              </div>
              <div className="text-right">
                <p className="text-black text-sm font-bold">2h 15m</p>
                <p className="text-gray-500 text-xs">389 viewers</p>
              </div>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-black text-sm font-semibold">Live Stream #3</p>
                <p className="text-gray-500 text-xs">2024-01-13 19:30 - 21:45</p>
              </div>
              <div className="text-right">
                <p className="text-black text-sm font-bold">2h 15m</p>
                <p className="text-gray-500 text-xs">312 viewers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-black text-lg font-bold mb-4">Performance Metrics</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 text-sm">Average Viewers</span>
                <span className="text-black text-sm font-bold">385</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '77%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 text-sm">Engagement Rate</span>
                <span className="text-black text-sm font-bold">85%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 text-sm">Gifts Received</span>
                <span className="text-black text-sm font-bold">1,234</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '90%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FooterBar onNavigate={onNavigate} />
    </div>
  );
};

export default LiveDataPage;

