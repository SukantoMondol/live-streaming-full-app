import React, { useState } from 'react';

interface CoinSellerScreenProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const CoinSellerScreen: React.FC<CoinSellerScreenProps> = ({ onNavigate: _onNavigate, onBack }) => {
  const [formData, setFormData] = useState({
    name: '',
    verificationCode: '',
    country: '',
    phoneNumber: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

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
          <h1 className="text-black text-lg font-bold">Coin Seller</h1>
          
          {/* Empty space for balance */}
          <div className="w-8"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 pb-20 overflow-y-auto">
        {/* Form Fields */}
        <div className="space-y-6">
          {/* Name Field */}
          <div>
            <label className="block text-black text-sm font-semibold mb-2">Name</label>
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="w-full h-12 px-4 rounded-xl bg-gray-200 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* WorldLive Verification Code Field */}
          <div>
            <label className="block text-black text-sm font-semibold mb-2">WorldLive Verification Code</label>
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="Verification Code"
                value={formData.verificationCode}
                onChange={(e) => handleInputChange('verificationCode', e.target.value)}
                className="flex-1 h-12 px-4 rounded-xl bg-gray-200 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button 
                className="px-6 py-3 rounded-xl text-white font-semibold"
                style={{
                  background: 'linear-gradient(90deg, #8B5CF6 0%, #3B82F6 100%)'
                }}
              >
                Get
              </button>
            </div>
          </div>

          {/* Country Field */}
          <div>
            <label className="block text-black text-sm font-semibold mb-2">Country</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Please enter Coin selling area"
                value={formData.country}
                onChange={(e) => handleInputChange('country', e.target.value)}
                className="w-full h-12 px-4 pr-10 rounded-xl bg-gray-200 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9l6 6 6-6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Phone Number Field */}
          <div>
            <label className="block text-black text-sm font-semibold mb-2">Phone Number</label>
            <div className="flex space-x-2">
              <button 
                className="px-3 py-3 rounded-xl text-white font-semibold text-sm"
                style={{ background: '#3B82F6' }}
              >
                +92~
              </button>
              <input
                type="text"
                placeholder="WhatsApp Number"
                value={formData.phoneNumber}
                onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                className="flex-1 h-12 px-4 rounded-xl bg-gray-200 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
        </div>

        {/* ID Information Section */}
        <div className="mt-8">
          <label className="block text-black text-sm font-semibold mb-2">ID information</label>
          <p className="text-gray-600 text-xs mb-4">Please upload valid document</p>
          
          <div className="grid grid-cols-2 gap-4">
            {/* ID Card Front */}
            <div className="flex flex-col items-center">
              <div className="w-full h-32 bg-gray-200 rounded-xl flex items-center justify-center mb-2">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="13" r="4" stroke="#666" strokeWidth="2"/>
                </svg>
              </div>
              <span className="text-black text-xs">ID Card Front</span>
            </div>
            
            {/* ID Card Back */}
            <div className="flex flex-col items-center">
              <div className="w-full h-32 bg-gray-200 rounded-xl flex items-center justify-center mb-2">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" stroke="#666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="13" r="4" stroke="#666" strokeWidth="2"/>
                </svg>
              </div>
              <span className="text-black text-xs">ID Card Back</span>
            </div>
          </div>
        </div>

        {/* Apply Button */}
        <div className="mt-8">
          <button 
            className="w-full py-4 rounded-xl text-white font-semibold text-lg"
            style={{
              background: 'linear-gradient(90deg, #FF6B9D 0%, #87CEEB 100%)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
            }}
          >
            Apply
          </button>
        </div>

        {/* Warm Tips */}
        <div className="mt-8">
          <h3 className="text-black text-sm font-semibold mb-3">Warm Tips :</h3>
          <div className="space-y-2">
            <div className="flex items-start space-x-2">
              <span className="text-black text-sm font-bold">1.</span>
              <span className="text-black text-sm">Accept Driving Licensee</span>
            </div>
            <div className="flex items-start space-x-2">
              <span className="text-black text-sm font-bold">2.</span>
              <span className="text-black text-sm">Accept Govt ID</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoinSellerScreen;
