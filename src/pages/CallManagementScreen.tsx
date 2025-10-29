import React, { useState } from 'react';

interface CallManagementScreenProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const CallManagementScreen: React.FC<CallManagementScreenProps> = ({ onNavigate: _onNavigate, onBack }) => {
  const [privateCallOn, setPrivateCallOn] = useState(true);
  const [randomCallOn, setRandomCallOn] = useState(false);
  const [selectedPrice, setSelectedPrice] = useState('1000');

  const priceOptions = [
    { value: '1000', label: '1000/min' },
    { value: '2000', label: '2000/min' },
    { value: '3000', label: '3000/min' },
    { value: '5000', label: '5000/min' },
  ];

  const unlockPrices = [
    { level: 'Lv1 - Lv3', price: '2000/min' },
    { level: 'Lv4', price: '3500/min' },
    { level: 'Lv5', price: '4500/min' },
    { level: 'Lv6', price: '6000/min' },
    { level: 'Lv7', price: '7000/min' },
    { level: 'Lv8', price: '8000/min' },
    { level: 'Lv9-Lv20', price: '12000/min' },
  ];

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
          <h1 className="text-black text-lg font-semibold">Call Management</h1>
          
          {/* Empty space for balance */}
          <div className="w-8 h-8" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-8">
        {/* Diamond Balance Display */}
        <div className="text-center mb-8">
          <div className="relative inline-block">
            <svg width="120" height="120" viewBox="0 0 120 120" className="mx-auto">
              <defs>
                <linearGradient id="diamondGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#1D4ED8" />
                </linearGradient>
              </defs>
              <path
                d="M60 10 L90 40 L60 70 L30 40 Z"
                fill="url(#diamondGradient)"
                stroke="#1D4ED8"
                strokeWidth="2"
              />
              <path
                d="M60 70 L90 40 L90 80 L60 110 L30 80 L30 40 Z"
                fill="url(#diamondGradient)"
                stroke="#1D4ED8"
                strokeWidth="2"
              />
            </svg>
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2">
              <div className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                1500
              </div>
            </div>
          </div>
        </div>

        {/* Call Type Toggles */}
        <div className="bg-blue-100 rounded-xl p-4 mb-6">
          <div className="space-y-4">
            {/* Private Call */}
            <div className="flex items-center justify-between">
              <span className="text-black font-medium">Private call</span>
              <button
                onClick={() => setPrivateCallOn(!privateCallOn)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  privateCallOn ? 'bg-green-500' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    privateCallOn ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Random Call */}
            <div className="flex items-center justify-between">
              <span className="text-black font-medium">Random call</span>
              <button
                onClick={() => setRandomCallOn(!randomCallOn)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  randomCallOn ? 'bg-green-500' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    randomCallOn ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Set Your Price Section */}
        <div className="bg-blue-100 rounded-xl p-4 mb-6">
          <h3 className="text-black text-lg font-semibold text-center mb-4">Set Your price</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-black font-medium">Set a Diamond</span>
              <div className="relative">
                <select
                  value={selectedPrice}
                  onChange={(e) => setSelectedPrice(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {priceOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      💎 {option.label}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
            
            <p className="text-gray-600 text-xs text-center">
              Average earn coin set per min in video calls.
            </p>
          </div>
        </div>

        {/* Unlock New Price Section */}
        <div className="bg-blue-100 rounded-xl p-4">
          <h3 className="text-black text-lg font-semibold text-center mb-4">Unlock New Price</h3>
          
          <div className="space-y-2">
            {unlockPrices.map((item, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-blue-200 last:border-b-0">
                <span className="text-black font-medium text-sm">{item.level}</span>
                <span className="text-blue-600 font-semibold text-sm">💎 {item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallManagementScreen;
