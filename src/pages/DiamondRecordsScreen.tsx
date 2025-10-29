import React, { useState } from 'react';

interface DiamondRecordsScreenProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const DiamondRecordsScreen: React.FC<DiamondRecordsScreenProps> = ({ onBack }) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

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
          <h1 className="text-black text-lg font-bold">Diamond Records</h1>
          
          {/* Empty space for balance */}
          <div className="w-8"></div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="px-6 mb-6">
        <div className="flex space-x-3">
          {/* Date Range Button */}
          <button
            onClick={() => setShowDatePicker(!showDatePicker)}
            className="flex-1 bg-white rounded-lg px-4 py-3 flex items-center justify-between shadow-sm"
          >
            <span className="text-black text-sm">2025-01-18 To 2025-01-20</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
          {/* Filter Button */}
          <button
            onClick={() => setShowFilterDropdown(!showFilterDropdown)}
            className="px-4 py-3 bg-yellow-400 rounded-lg flex items-center space-x-2 shadow-sm"
          >
            <span className="text-black text-sm font-semibold">ALL</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Main Content - Empty State */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        {/* Empty State Illustration */}
        <div className="relative w-full max-w-sm">
          {/* Background Elements */}
          <div className="absolute inset-0 opacity-20">
            {/* Question Marks */}
            <div className="absolute top-10 left-8 text-2xl text-gray-400">?</div>
            <div className="absolute top-20 right-12 text-xl text-gray-400">?</div>
            <div className="absolute bottom-20 left-16 text-lg text-gray-400">?</div>
            
            {/* Curved Arrows */}
            <svg className="absolute top-16 right-8 w-8 h-8 text-gray-400" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C17.52 2 22 6.48 22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <svg className="absolute bottom-16 left-8 w-6 h-6 text-gray-400" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C17.52 2 22 6.48 22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>

          {/* Main Illustration */}
          <div className="relative z-10">
            {/* Person */}
            <div className="absolute left-4 top-8 z-20">
              {/* Person Body */}
              <div className="w-16 h-20 bg-yellow-400 rounded-t-full relative">
                {/* Head */}
                <div className="w-8 h-8 bg-pink-200 rounded-full absolute -top-4 left-1/2 transform -translate-x-1/2">
                  {/* Hair */}
                  <div className="w-8 h-4 bg-gray-800 rounded-t-full absolute -top-2"></div>
                </div>
                
                {/* Speech Bubble */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                  <div className="bg-white rounded-lg px-2 py-1 shadow-sm">
                    <span className="text-black text-xs font-bold">!!!</span>
                  </div>
                  <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white mx-auto"></div>
                </div>
                
                {/* Shirt */}
                <div className="w-16 h-12 bg-yellow-400 rounded-t-full"></div>
                
                {/* Pants */}
                <div className="w-12 h-8 bg-gray-600 rounded-b-lg mx-auto mt-1"></div>
                
                {/* Shoes */}
                <div className="w-14 h-3 bg-gray-300 rounded-full mx-auto mt-1"></div>
              </div>
            </div>

            {/* Sad Folder */}
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-24 h-32 bg-yellow-400 rounded-lg shadow-lg relative">
                {/* Folder Face */}
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
                  {/* Eyes */}
                  <div className="flex space-x-2 mb-1">
                    <div className="w-2 h-2 bg-black rounded-full"></div>
                    <div className="w-2 h-2 bg-black rounded-full"></div>
                  </div>
                  {/* Sad Mouth */}
                  <div className="w-4 h-1 bg-black rounded-full mx-auto"></div>
                </div>
                
                {/* Folder Details */}
                <div className="absolute top-2 left-2 w-8 h-1 bg-yellow-500 rounded"></div>
                <div className="absolute top-4 left-2 w-6 h-1 bg-yellow-500 rounded"></div>
              </div>
            </div>

            {/* Dashed Line with Bug */}
            <div className="absolute right-8 top-1/2 transform -translate-y-1/2">
              <svg width="40" height="20" viewBox="0 0 40 20" className="text-gray-400">
                <path d="M0 10 Q10 5 20 10 Q30 15 40 10" stroke="currentColor" strokeWidth="2" strokeDasharray="4,4" fill="none"/>
                {/* Bug at end */}
                <circle cx="38" cy="10" r="2" fill="currentColor"/>
                <path d="M36 8 L40 8 M36 12 L40 12" stroke="currentColor" strokeWidth="1"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Empty State Text */}
        <div className="text-center mt-8">
          <h2 className="text-black text-lg font-semibold mb-2">No Records Found</h2>
          <p className="text-gray-600 text-sm">
            No diamond records available for the selected date range.
          </p>
        </div>
      </div>

      {/* Bottom Border */}
      <div className="w-full h-px bg-gray-300"></div>
    </div>
  );
};

export default DiamondRecordsScreen;
