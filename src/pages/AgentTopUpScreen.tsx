import React, { useState } from 'react';

interface AgentTopUpScreenProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const AgentTopUpScreen: React.FC<AgentTopUpScreenProps> = ({ onNavigate, onBack }) => {
  const [diamondBalance] = useState(0);

  const topUpPackages = [
    {
      id: 1,
      newAmount: '9200',
      originalAmount: '8600',
      price: '100$',
      rate: '1$=8600'
    },
    {
      id: 2,
      newAmount: '9400',
      originalAmount: '8600',
      price: '500$',
      rate: '1$=8600'
    },
    {
      id: 3,
      newAmount: '9700',
      originalAmount: '8600',
      price: '2000$',
      rate: '1$=8600'
    },
    {
      id: 4,
      newAmount: '9900',
      originalAmount: '8600',
      price: '5000$',
      rate: '1$=8600'
    }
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
          <h1 className="text-black text-lg font-bold">Top Up</h1>
          
          {/* Records Button */}
          <button 
            className="text-black text-sm"
            onClick={() => onNavigate?.('diamond-records')}
          >
            Records
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pb-20 overflow-y-auto">
        {/* Diamonds Section */}
        <div className="mb-6">
          <h2 className="text-black text-lg font-bold text-right mb-4">Diamonds</h2>
          
          {/* Diamond Balance Card */}
          <div 
            className="w-full rounded-2xl p-6 relative overflow-hidden"
            style={{
              background: 'linear-gradient(90deg, #FF6B9D 0%, #8B5CF6 100%)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
            }}
          >
            {/* Diamond Icon */}
            <div className="absolute -left-4 -top-4 w-20 h-20">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#8B5CF6"/>
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#3B82F6" opacity="0.7"/>
              </svg>
            </div>
            
            {/* Balance Info */}
            <div className="text-right">
              <div className="text-white text-4xl font-bold mb-1">{diamondBalance}</div>
              <div className="text-white text-sm opacity-90">Diamond Balance</div>
            </div>
          </div>
        </div>

        {/* Top Up Section */}
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <h3 className="text-black text-lg font-bold mr-2">Top Up</h3>
            <div className="w-8 h-0.5 bg-black"></div>
          </div>
          
          {/* Top Up Packages Grid */}
          <div className="grid grid-cols-2 gap-4">
            {topUpPackages.map((pkg) => (
              <div key={pkg.id} className="bg-white rounded-xl p-4 shadow-lg relative">
                {/* Rate Tag */}
                <div 
                  className="absolute -top-2 -right-2 px-2 py-1 rounded-lg text-white text-xs font-bold"
                  style={{ background: '#FF8C00' }}
                >
                  {pkg.rate}
                </div>
                
                {/* Diamond Icon */}
                <div className="flex justify-center mb-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#8B5CF6"/>
                  </svg>
                </div>
                
                {/* Amount */}
                <div className="text-center mb-2">
                  <div className="text-black text-lg font-bold">{pkg.newAmount}</div>
                  <div className="text-gray-500 text-sm">{pkg.originalAmount}</div>
                </div>
                
                {/* Price */}
                <div className="text-center">
                  <div className="text-black text-lg font-bold">{pkg.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recharge Notice Section */}
        <div>
          <h3 className="text-black text-lg font-bold mb-4">Recharge Notice</h3>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-2">
              <span className="text-black text-sm font-bold">1.</span>
              <span className="text-black text-sm">
                Please Contact to Worldlive Admin for recharge
              </span>
            </div>
            
            <div className="flex items-start space-x-2">
              <span className="text-black text-sm font-bold">2.</span>
              <span className="text-black text-sm">
                Refunds are not supported after successful recharge.
              </span>
            </div>
            
            <div className="flex items-start space-x-2">
              <span className="text-black text-sm font-bold">3.</span>
              <span className="text-black text-sm">
                This is only for Coin seller Agents
              </span>
            </div>
            
            <div className="flex items-start space-x-2">
              <span className="text-black text-sm font-bold">4.</span>
              <span className="text-black text-sm">
                Who recharge more than 2k $ they get coin grab in app
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentTopUpScreen;
