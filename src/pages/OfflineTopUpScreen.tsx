import React, { useState } from 'react';

interface OfflineTopUpScreenProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const OfflineTopUpScreen: React.FC<OfflineTopUpScreenProps> = ({ onNavigate: _onNavigate, onBack }) => {
  const [diamondBalance] = useState(0);
  const [selectedCountry, setSelectedCountry] = useState('');
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);

  const countries = [
    'United States',
    'Canada',
    'United Kingdom',
    'Australia',
    'Germany',
    'France',
    'Japan',
    'South Korea',
    'Philippines',
    'India',
    'Brazil',
    'Mexico'
  ];

  const topUpPackages = [
    {
      id: 1,
      newAmount: '6325',
      originalAmount: '5500',
      bonus: '+15%',
      price: '$ 0.99'
    },
    {
      id: 2,
      newAmount: '66,000',
      originalAmount: '55,000',
      bonus: '+20%',
      price: '$ 9.99'
    },
    {
      id: 3,
      newAmount: '103,125',
      originalAmount: '82,2500',
      bonus: '+25%',
      price: '$ 14.99'
    },
    {
      id: 4,
      newAmount: '213,436',
      originalAmount: '164,945',
      bonus: '+30%',
      price: '$ 29.99'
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
          <h1 className="text-black text-lg font-bold">Offline Top Up</h1>
          
          {/* Records Button */}
          <button className="text-black text-sm">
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

        {/* Country Selection */}
        <div className="mb-6">
          <label className="block text-black text-sm font-semibold mb-2">Select Country</label>
          <div className="relative">
            <button
              onClick={() => setShowCountryDropdown(!showCountryDropdown)}
              className="w-full h-12 px-4 pr-10 rounded-xl bg-gray-200 text-black text-left focus:outline-none focus:ring-2 focus:ring-purple-500 flex items-center justify-between"
            >
              <span className={selectedCountry ? 'text-black' : 'text-gray-500'}>
                {selectedCountry || 'Please select your country'}
              </span>
              <svg 
                width="16" 
                height="16" 
                viewBox="0 0 24 24" 
                fill="none"
                className={`transform transition-transform ${showCountryDropdown ? 'rotate-180' : ''}`}
              >
                <path d="M6 9l6 6 6-6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            {/* Country Dropdown */}
            {showCountryDropdown && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-lg border border-gray-200 z-10 max-h-48 overflow-y-auto">
                {countries.map((country, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setSelectedCountry(country);
                      setShowCountryDropdown(false);
                    }}
                    className="w-full px-4 py-3 text-left text-black hover:bg-gray-100 first:rounded-t-xl last:rounded-b-xl"
                  >
                    {country}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Top Up Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <h3 className="text-black text-lg font-bold mr-2">Top Up</h3>
              <div className="w-8 h-0.5 bg-black"></div>
            </div>
            <span className="text-black text-sm">Agent upto 40% extra</span>
          </div>
          
          {/* Top Up Packages Grid */}
          <div className="grid grid-cols-2 gap-4">
            {topUpPackages.map((pkg) => (
              <div key={pkg.id} className="bg-white rounded-xl p-4 shadow-lg relative">
                {/* Bonus Badge */}
                <div 
                  className="absolute -top-2 -right-2 px-2 py-1 rounded-lg text-white text-xs font-bold"
                  style={{ background: '#FF8C00' }}
                >
                  {pkg.bonus}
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
                  <div className="text-gray-500 text-sm line-through">{pkg.originalAmount}</div>
                </div>
                
                {/* Price Button */}
                <button 
                  className="w-full py-2 bg-gray-100 rounded-lg text-black text-sm font-semibold hover:bg-gray-200 transition-colors"
                  disabled={!selectedCountry}
                >
                  {pkg.price}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Offline Top Up Notice Section */}
        <div>
          <h3 className="text-black text-lg font-bold mb-4">Offline Top Up Notice</h3>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-2">
              <span className="text-black text-sm font-bold">1.</span>
              <span className="text-black text-sm">
                Please select your country before proceeding with the top-up.
              </span>
            </div>
            
            <div className="flex items-start space-x-2">
              <span className="text-black text-sm font-bold">2.</span>
              <span className="text-black text-sm">
                Offline top-up may take 24-48 hours to process.
              </span>
            </div>
            
            <div className="flex items-start space-x-2">
              <span className="text-black text-sm font-bold">3.</span>
              <span className="text-black text-sm">
                Refunds are not supported after successful offline recharge.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfflineTopUpScreen;
