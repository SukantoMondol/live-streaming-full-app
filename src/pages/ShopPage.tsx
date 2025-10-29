import React, { useState } from 'react';
import FooterBar from '../components/FooterBar';

interface ShopPageProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const ShopPage: React.FC<ShopPageProps> = ({ onNavigate, onBack }) => {
  const [activeCategory, setActiveCategory] = useState('Frame');
  const [selectedItem, setSelectedItem] = useState(0);

  const categories = [
    { name: 'Frame', icon: '👑' },
    { name: 'Party Theme', icon: '🎉' },
    { name: 'Chat Bubble', icon: '💬' },
    { name: 'Special ID', icon: '🆔' },
    { name: 'Entrance', icon: '🚪' },
    { name: 'Ride', icon: '🚗' },
  ];

  const rideItems = [
    { name: 'Pink Rose Carriage', price: '360,000', image: '🚗💐' },
    { name: 'Ultimate sports car', price: '360,000', image: '🚗💜' },
    { name: 'Luxury car beauty', price: '360,000', image: '🚗👗' },
  ];

  const entranceItems = [
    { name: 'Luxury sports ride', price: '360,000', image: '🚪🟠' },
    { name: 'Aurora sports car', price: '360,000', image: '🚪🟠' },
    { name: 'Wansheng Car', price: '360,000', image: '🚪🟠' },
  ];

  const frameItems = [
    { name: 'Angel', price: '360,000', image: '👼', featured: true },
    { name: 'Floral Bike', price: '360,000', image: '🖼️🖤' },
    { name: 'Floral Bike', price: '360,000', image: '🖼️💜' },
    { name: 'Floral Bike', price: '360,000', image: '🖼️🌿' },
    { name: 'Floral Bike', price: '360,000', image: '🖼️🌼' },
    { name: 'Floral Bike', price: '360,000', image: '🖼️🌻' },
    { name: 'Floral Bike', price: '360,000', image: '🖼️👼' },
    { name: 'Floral Bike', price: '360,000', image: '🖼️👼' },
    { name: 'Floral Bike', price: '360,000', image: '🖼️👼' },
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
          <h1 className="text-black text-lg font-semibold">{activeCategory || 'Shop'}</h1>
          
          {/* Empty space for balance */}
          <div className="w-8 h-8" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-6 pb-24 overflow-y-auto">
        {/* Category Buttons */}
        <div className="mb-6">
          <div className="grid grid-cols-3 gap-3">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveCategory(category.name);
                  setSelectedItem(0);
                }}
                className={`bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all ${
                  activeCategory === category.name ? 'ring-2 ring-purple-400' : ''
                }`}
              >
                <div className="flex flex-col items-center justify-center space-y-2">
                  <div className="text-3xl">{category.icon}</div>
                  <span className="text-xs text-gray-700 font-medium text-center">{category.name}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* When Frame category is selected */}
        {activeCategory === 'Frame' && (
          <>
            {/* Featured Item Display */}
            <div className="mb-4 bg-gradient-to-br from-green-50 to-gray-100 rounded-xl p-6 shadow-sm">
              <div className="flex justify-center mb-3">
                <div className="text-6xl">
                  {frameItems[selectedItem]?.image || '👼'}
                </div>
              </div>
              <h3 className="text-center text-black text-lg font-semibold">
                {frameItems[selectedItem]?.name || 'Angel'}
              </h3>
            </div>

            {/* Grid of Items */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {frameItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedItem(index)}
                  className={`bg-white rounded-xl shadow-sm overflow-hidden transition-all ${
                    selectedItem === index ? 'ring-2 ring-orange-500' : ''
                  }`}
                >
                  <div className="aspect-square bg-gradient-to-br from-pink-100 to-yellow-100 flex items-center justify-center text-2xl">
                    {item.image}
                  </div>
                  <div className="p-2">
                    <p className="text-xs text-gray-600 mb-0.5 line-clamp-1">{item.name}</p>
                    <p className="text-xs font-bold text-orange-600">💎 {item.price}</p>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {/* When other categories are selected - show sections */}
        {activeCategory !== 'Frame' && activeCategory !== '' && (
          <>
            {/* Ride Section */}
            {activeCategory === 'Ride' && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-black text-lg font-bold">Ride</h2>
                  <button className="text-purple-600 text-sm font-medium">All &gt;</button>
                </div>
                
                <div className="grid grid-cols-3 gap-3">
                  {rideItems.map((item, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-sm overflow-hidden">
                      <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-4xl">
                        {item.image}
                      </div>
                      <div className="p-3">
                        <p className="text-xs text-gray-600 mb-1 line-clamp-2">{item.name}</p>
                        <p className="text-xs font-bold text-purple-600">💎 {item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Entrance Section */}
            {activeCategory === 'Entrance' && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-black text-lg font-bold">Entrance</h2>
                  <button className="text-purple-600 text-sm font-medium">All &gt;</button>
                </div>
                
                <div className="grid grid-cols-3 gap-3">
                  {entranceItems.map((item, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-sm overflow-hidden">
                      <div className="aspect-square bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center text-4xl">
                        {item.image}
                      </div>
                      <div className="p-3">
                        <p className="text-xs text-gray-600 mb-1 line-clamp-2">{item.name}</p>
                        <p className="text-xs font-bold text-purple-600">💎 {item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Bottom Purchase Bar - only for Frame category */}
      {activeCategory === 'Frame' && (
        <div className="fixed bottom-0 left-0 right-0 w-full bg-white border-t border-gray-200 px-6 py-4 flex items-center justify-between safe-area-inset-bottom" style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}>
          <div className="flex items-center gap-2">
            <span className="text-xl">💎</span>
            <span className="text-lg font-bold text-gray-800">
              {frameItems[selectedItem]?.price || '360,000'}
            </span>
          </div>
          <button 
            className="px-8 py-3 rounded-xl font-semibold text-white"
            style={{
              background: 'linear-gradient(90deg, #E8D5FF 0%, #A8D8FF 100%)'
            }}
          >
            Purchase
          </button>
        </div>
      )}

      {/* Footer Bar */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-50">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  );
};

export default ShopPage;

