import React from 'react';
import FooterBar from '../components/FooterBar';

interface WalletPageProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const WalletPage: React.FC<WalletPageProps> = ({ onNavigate, onBack }) => {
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
          <h1 className="text-black text-lg font-bold">Wallet</h1>
          <div className="w-8 h-8" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-6 pb-32 overflow-y-auto">
        {/* Balance Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-2xl">💎</span>
              </div>
              <div>
                <p className="text-gray-600 text-xs">Diamonds</p>
                <p className="text-black text-xl font-bold">10,000,00</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate?.('recharge')}
              className="w-full py-2 bg-blue-500 text-white rounded-lg text-sm font-semibold"
            >
              Recharge
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-yellow-200 rounded-full flex items-center justify-center">
                <span className="text-yellow-600 text-2xl">🪙</span>
              </div>
              <div>
                <p className="text-gray-600 text-xs">Coins</p>
                <p className="text-black text-xl font-bold">20,000</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate?.('recharge')}
              className="w-full py-2 bg-yellow-500 text-white rounded-lg text-sm font-semibold"
            >
              Recharge
            </button>
          </div>
        </div>

        {/* Transaction History */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-black text-lg font-bold mb-4">Transaction History</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600">+</span>
                </div>
                <div>
                  <p className="text-black text-sm font-semibold">Recharge</p>
                  <p className="text-gray-500 text-xs">2024-01-15 10:30</p>
                </div>
              </div>
              <p className="text-green-600 font-bold">+1,000 💎</p>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <span className="text-red-600">-</span>
                </div>
                <div>
                  <p className="text-black text-sm font-semibold">Gift Sent</p>
                  <p className="text-gray-500 text-xs">2024-01-14 15:20</p>
                </div>
              </div>
              <p className="text-red-600 font-bold">-500 💎</p>
            </div>
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600">+</span>
                </div>
                <div>
                  <p className="text-black text-sm font-semibold">Reward</p>
                  <p className="text-gray-500 text-xs">2024-01-13 09:15</p>
                </div>
              </div>
              <p className="text-green-600 font-bold">+200 🪙</p>
            </div>
          </div>
        </div>
      </div>

      <FooterBar onNavigate={onNavigate} />
    </div>
  );
};

export default WalletPage;

