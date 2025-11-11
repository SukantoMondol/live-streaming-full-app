import React, { useState } from 'react';
import FooterBar from '../components/FooterBar';

interface AddHostPageProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const AddHostPage: React.FC<AddHostPageProps> = ({ onNavigate, onBack }) => {
  const [formData, setFormData] = useState({
    hostId: '',
    hostName: '',
    phone: '',
    email: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    // Handle form submission
    alert('Host added successfully!');
  };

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
          <h1 className="text-black text-lg font-bold">Add Host</h1>
          <div className="w-8 h-8" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-6 pb-32 overflow-y-auto">
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-black text-lg font-bold mb-6">Host Information</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-black text-sm font-semibold mb-2">
                Host ID / WorldLive ID
              </label>
              <input
                type="text"
                placeholder="Enter Host ID"
                value={formData.hostId}
                onChange={(e) => handleInputChange('hostId', e.target.value)}
                className="w-full px-4 py-3 bg-gray-100 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-purple-500 text-black"
              />
            </div>

            <div>
              <label className="block text-black text-sm font-semibold mb-2">
                Host Name
              </label>
              <input
                type="text"
                placeholder="Enter Host Name"
                value={formData.hostName}
                onChange={(e) => handleInputChange('hostName', e.target.value)}
                className="w-full px-4 py-3 bg-gray-100 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-purple-500 text-black"
              />
            </div>

            <div>
              <label className="block text-black text-sm font-semibold mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="Enter Phone Number"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="w-full px-4 py-3 bg-gray-100 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-purple-500 text-black"
              />
            </div>

            <div>
              <label className="block text-black text-sm font-semibold mb-2">
                Email (Optional)
              </label>
              <input
                type="email"
                placeholder="Enter Email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full px-4 py-3 bg-gray-100 rounded-lg border-none focus:outline-none focus:ring-2 focus:ring-purple-500 text-black"
              />
            </div>

            <button
              onClick={handleSubmit}
              className="w-full py-4 bg-purple-500 text-white rounded-xl font-bold text-lg shadow-lg mt-6"
            >
              Add Host
            </button>
          </div>
        </div>

        {/* Host List */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mt-6">
          <h3 className="text-black text-lg font-bold mb-4">My Hosts</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-3 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600 text-lg">👤</span>
                </div>
                <div>
                  <p className="text-black text-sm font-semibold">John Doe</p>
                  <p className="text-gray-500 text-xs">ID: 1234567</p>
                </div>
              </div>
              <button className="text-red-500 text-sm">Remove</button>
            </div>
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600 text-lg">👤</span>
                </div>
                <div>
                  <p className="text-black text-sm font-semibold">Jane Smith</p>
                  <p className="text-gray-500 text-xs">ID: 7654321</p>
                </div>
              </div>
              <button className="text-red-500 text-sm">Remove</button>
            </div>
          </div>
        </div>
      </div>

      <FooterBar onNavigate={onNavigate} />
    </div>
  );
};

export default AddHostPage;

