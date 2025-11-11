import React from 'react';
import FooterBar from '../components/FooterBar';

interface DiamondTradingPageProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const DiamondTradingPage: React.FC<DiamondTradingPageProps> = ({ onNavigate, onBack }) => {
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
          <h1 className="text-black text-lg font-bold">Diamond Trading</h1>
          <div className="w-8 h-8" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-6 pb-32 overflow-y-auto">
        {/* Balance */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-2">Available Diamonds</p>
              <p className="text-black text-3xl font-bold">10,000,00 💎</p>
            </div>
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 text-4xl">💎</span>
            </div>
          </div>
        </div>

        {/* Trading Options */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
          <h3 className="text-black text-lg font-bold mb-4">Trading Options</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-3xl">💎</span>
                <div>
                  <p className="text-black text-sm font-semibold">Sell Diamonds</p>
                  <p className="text-gray-500 text-xs">Rate: 1 💎 = $0.10</p>
                </div>
              </div>
              <button
                className="px-6 py-2 bg-blue-500 text-white rounded-lg text-sm font-semibold"
              >
                Sell
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-3xl">💰</span>
                <div>
                  <p className="text-black text-sm font-semibold">Buy Diamonds</p>
                  <p className="text-gray-500 text-xs">Rate: $1.00 = 10 💎</p>
                </div>
              </div>
              <button
                onClick={() => onNavigate?.('recharge')}
                className="px-6 py-2 bg-green-500 text-white rounded-lg text-sm font-semibold"
              >
                Buy
              </button>
            </div>
          </div>
        </div>

        {/* Trading History */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-black text-lg font-bold mb-4">Trading History</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-red-600 text-xl">↓</span>
                </div>
                <div>
                  <p className="text-black text-sm font-semibold">Sold Diamonds</p>
                  <p className="text-gray-500 text-xs">2024-01-15 10:30</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-red-600 font-bold">-1,000 💎</p>
                <p className="text-gray-500 text-xs">$100.00</p>
              </div>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-xl">↑</span>
                </div>
                <div>
                  <p className="text-black text-sm font-semibold">Bought Diamonds</p>
                  <p className="text-gray-500 text-xs">2024-01-14 15:20</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-green-600 font-bold">+5,000 💎</p>
                <p className="text-gray-500 text-xs">$500.00</p>
              </div>
            </div>
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-red-600 text-xl">↓</span>
                </div>
                <div>
                  <p className="text-black text-sm font-semibold">Sold Diamonds</p>
                  <p className="text-gray-500 text-xs">2024-01-13 09:15</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-red-600 font-bold">-500 💎</p>
                <p className="text-gray-500 text-xs">$50.00</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FooterBar onNavigate={onNavigate} />
    </div>
  );
};

export default DiamondTradingPage;

