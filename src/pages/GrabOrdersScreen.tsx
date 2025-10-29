import React from 'react';

interface GrabOrdersScreenProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const GrabOrdersScreen: React.FC<GrabOrdersScreenProps> = ({ onNavigate, onBack }) => {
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
          <h1 className="text-black text-lg font-bold">Grab Orders</h1>
          
          {/* Wi-Fi Icon */}
          <div className="w-8 h-8 flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M5 12.55a11 11 0 0 1 14.08 0" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M1.42 9a16 16 0 0 1 21.16 0" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M8.53 16.11a6 6 0 0 1 6.95 0" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="12" y1="20" x2="12.01" y2="20" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pb-20 overflow-y-auto">
        {/* Main Content Card */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          {/* Income Details Section */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-black text-base font-bold">Total income</span>
              <span className="text-gray-600 text-base">100,000</span>
            </div>
            
            <div className="flex items-center justify-between mb-3">
              <span className="text-black text-sm">Order income:</span>
              <span className="text-gray-600 text-sm">97,000</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-black text-sm">Reward:</span>
              <span className="text-gray-600 text-sm">3000</span>
            </div>
          </div>

          {/* Divider Line */}
          <div className="w-full h-px bg-gray-300 mb-6"></div>

          {/* Order Details Section */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-black text-base font-bold">Order:</span>
              <span className="text-gray-600 text-base">100,000</span>
            </div>
            
            <div className="flex items-center justify-between mb-3">
              <span className="text-black text-sm">Amount of payment:</span>
              <span className="text-gray-600 text-sm">$ 10</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-black text-sm">Payment channels:</span>
              <span className="text-gray-600 text-sm">Localpayment</span>
            </div>
          </div>
        </div>

        {/* Grab Button */}
        <div className="mt-8 flex justify-center">
          <button 
            className="w-full py-4 rounded-xl text-white font-semibold text-lg"
            style={{
              background: 'linear-gradient(90deg, #FF6B9D 0%, #87CEEB 100%)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
            }}
            onClick={() => {
              // Navigate to My Orders page
              onNavigate?.('my-orders');
            }}
          >
            Grab
          </button>
        </div>
      </div>
    </div>
  );
};

export default GrabOrdersScreen;
