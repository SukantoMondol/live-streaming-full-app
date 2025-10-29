import React, { useState, useEffect } from 'react';

interface MyOrdersScreenProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const MyOrdersScreen: React.FC<MyOrdersScreenProps> = ({ onNavigate: _onNavigate, onBack }) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 1,
    minutes: 48,
    seconds: 17
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 0, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (num: number) => num.toString().padStart(2, '0');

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
          <h1 className="text-black text-lg font-bold">My Orders</h1>
          
          {/* Status Icons */}
          <div className="flex items-center space-x-1">
            <div className="w-4 h-3 bg-black rounded-sm"></div>
            <div className="w-4 h-3 bg-black rounded-sm"></div>
            <div className="w-4 h-3 bg-black rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pb-20 overflow-y-auto">
        {/* Top Card - Total Coin Income */}
        <div 
          className="w-full rounded-2xl p-6 mb-4 shadow-lg relative overflow-hidden"
          style={{
            background: 'linear-gradient(90deg, #E8D5FF 0%, #F0D5FF 100%)'
          }}
        >
          <h2 className="text-black text-lg font-bold mb-4">Total Coin income</h2>
          
          <div className="flex items-center space-x-2 mb-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFD700">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17h2v-2h-2v2zm0-4h2V7h2v8z"/>
            </svg>
            <span className="text-black text-xl font-bold">100,000</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-black text-sm">Rewards</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17h2v-2h-2v2zm0-4h2V7h2v8z"/>
            </svg>
            <span className="text-black text-sm">3000</span>
          </div>

          {/* Large Coin Graphic */}
          <div className="absolute -right-4 -top-4 opacity-30">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="#FFD700">
              <circle cx="12" cy="12" r="10" stroke="#FFD700" strokeWidth="2"/>
              <text x="12" y="16" textAnchor="middle" fontSize="12" fill="#FFD700" fontWeight="bold">$</text>
            </svg>
          </div>
        </div>

        {/* Middle Card - Total Income and Order Details */}
        <div 
          className="w-full rounded-2xl p-6 mb-4 shadow-lg"
          style={{
            background: 'linear-gradient(90deg, #FFF8DC 0%, #FFF5E0 100%)'
          }}
        >
          {/* Total Income Section */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-black text-base font-bold">Total income</span>
              <div className="flex items-center space-x-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17h2v-2h-2v2zm0-4h2V7h2v8z"/>
                </svg>
                <span className="text-black text-base">100,000</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between mb-3">
              <span className="text-black text-sm">Order income:</span>
              <div className="flex items-center space-x-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17h2v-2h-2v2zm0-4h2V7h2v8z"/>
                </svg>
                <span className="text-black text-sm">97,000</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-black text-sm">Reward:</span>
              <div className="flex items-center space-x-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17h2v-2h-2v2zm0-4h2V7h2v8z"/>
                </svg>
                <span className="text-black text-sm">3000</span>
              </div>
            </div>
          </div>

          {/* Divider Line */}
          <div className="w-full h-px bg-gray-300 mb-6"></div>

          {/* Order Details Section */}
          <div className="space-y-3">
            {/* Order Number */}
            <div className="flex items-center justify-between">
              <span className="text-black text-sm">Order Number:</span>
              <div className="flex items-center space-x-2">
                <span className="text-black text-sm">0002563145856625</span>
                <button className="w-4 h-4 bg-gray-300 rounded flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" fill="black"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Order Region */}
            <div className="flex items-center justify-between">
              <span className="text-black text-sm font-bold">Order Region:</span>
              <div className="flex items-center space-x-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" stroke="black" strokeWidth="2"/>
                  <path d="M7 21l5-5 5 5" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-black text-sm">USA</span>
              </div>
            </div>

            {/* Amount of Payment */}
            <div className="flex items-center justify-between">
              <span className="text-black text-sm">Amount of payment:</span>
              <span className="text-black text-sm">$ 10</span>
            </div>

            {/* Payment Channels */}
            <div className="flex items-center justify-between">
              <span className="text-black text-sm">Payment channels:</span>
              <span className="text-gray-600 text-sm">Localpayment</span>
            </div>

            {/* Account */}
            <div className="flex items-center justify-between">
              <span className="text-black text-sm">Account:</span>
              <div className="flex items-center space-x-2">
                <span className="text-black text-sm">000256625</span>
                <button className="w-4 h-4 bg-gray-300 rounded flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" fill="black"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Recipient Name */}
            <div className="flex items-center justify-between">
              <span className="text-black text-sm">Recipient Name:</span>
              <div className="flex items-center space-x-2">
                <span className="text-black text-sm">Reya</span>
                <button className="w-4 h-4 bg-gray-300 rounded flex items-center justify-center">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" fill="black"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Card - Payment Timer and Instructions */}
        <div 
          className="w-full rounded-2xl p-6 mb-6 shadow-lg"
          style={{
            background: 'linear-gradient(90deg, #E8D5FF 0%, #87CEEB 100%)'
          }}
        >
          <div className="flex items-start justify-between">
            {/* Left Side - Timer */}
            <div className="flex flex-col items-start">
              {/* Stopwatch Icon */}
              <div className="w-12 h-12 mb-3 relative">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
                  <path d="M12 6v6l4 2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="12" r="1" fill="white"/>
                </svg>
                {/* Red Ribbon */}
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">!</span>
                </div>
              </div>
              
              <span className="text-white text-sm font-bold mb-1">Remain</span>
              <span className="text-white text-lg font-bold">
                {formatTime(timeLeft.hours)}:{formatTime(timeLeft.minutes)}:{formatTime(timeLeft.seconds)}
              </span>
            </div>

            {/* Right Side - Instructions */}
            <div className="flex-1 ml-6">
              <div 
                className="w-full p-4 rounded-lg border-2"
                style={{
                  borderColor: '#87CEEB',
                  background: 'rgba(255, 255, 255, 0.1)'
                }}
              >
                <p className="text-black text-sm leading-relaxed">
                  Please pay immediately and upload the receipt. If you exceed the time limit, the payment qualification of the order will be cancelled.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          {/* Unable to pay Button */}
          <button 
            className="flex-1 py-3 rounded-xl text-black font-semibold border-2"
            style={{
              background: 'white',
              borderColor: '#87CEEB'
            }}
            onClick={() => {
              console.log('Unable to pay clicked');
            }}
          >
            Unable to pay
          </button>

          {/* Already paid Button */}
          <button 
            className="flex-1 py-3 rounded-xl text-white font-semibold"
            style={{
              background: '#87CEEB'
            }}
            onClick={() => {
              console.log('Already paid clicked');
            }}
          >
            Already paid
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyOrdersScreen;
