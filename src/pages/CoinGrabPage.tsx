import React, { useState } from 'react';
import { motion } from 'framer-motion';
import FooterBar from '../components/FooterBar';

interface CoinGrabPageProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const CoinGrabPage: React.FC<CoinGrabPageProps> = ({ onNavigate, onBack }) => {
  const [grabbed, setGrabbed] = useState(false);

  const handleGrab = () => {
    setGrabbed(true);
    setTimeout(() => setGrabbed(false), 2000);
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
          <h1 className="text-black text-lg font-bold">Coin Grab</h1>
          <div className="w-8 h-8" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-6 pb-32 overflow-y-auto">
        {/* Coin Display */}
        <div className="bg-white rounded-2xl p-8 mb-6 shadow-lg text-center">
          <div className="relative mb-6">
            <motion.div
              animate={grabbed ? { scale: [1, 1.5, 1], rotate: [0, 360, 0] } : {}}
              transition={{ duration: 0.5 }}
              className="text-8xl mb-4"
            >
              🪙
            </motion.div>
            {grabbed && (
              <motion.div
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: [1, 0], y: -50 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="text-green-500 text-2xl font-bold">+50 Coins!</span>
              </motion.div>
            )}
          </div>
          <p className="text-gray-600 text-sm mb-4">Tap to grab coins!</p>
          <button
            onClick={handleGrab}
            className="w-full py-4 bg-yellow-500 text-white rounded-xl font-bold text-lg shadow-lg"
          >
            Grab Coins
          </button>
        </div>

        {/* Daily Rewards */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
          <h3 className="text-black text-lg font-bold mb-4">Daily Rewards</h3>
          <div className="grid grid-cols-7 gap-2">
            {[1, 2, 3, 4, 5, 6, 7].map((day) => (
              <div
                key={day}
                className={`rounded-lg p-3 text-center ${
                  day <= 3 ? 'bg-green-100' : 'bg-gray-100'
                }`}
              >
                <p className="text-xs text-gray-600 mb-1">Day {day}</p>
                <p className="text-lg">🪙</p>
                <p className="text-xs font-bold">{day * 10}</p>
                {day <= 3 && (
                  <p className="text-xs text-green-600 font-bold mt-1">✓</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Grab History */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-black text-lg font-bold mb-4">Grab History</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🪙</span>
                <div>
                  <p className="text-black text-sm font-semibold">Coin Grab</p>
                  <p className="text-gray-500 text-xs">2024-01-15 10:30</p>
                </div>
              </div>
              <p className="text-green-600 font-bold">+50</p>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🪙</span>
                <div>
                  <p className="text-black text-sm font-semibold">Coin Grab</p>
                  <p className="text-gray-500 text-xs">2024-01-14 15:20</p>
                </div>
              </div>
              <p className="text-green-600 font-bold">+50</p>
            </div>
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🪙</span>
                <div>
                  <p className="text-black text-sm font-semibold">Daily Reward</p>
                  <p className="text-gray-500 text-xs">2024-01-13 09:00</p>
                </div>
              </div>
              <p className="text-green-600 font-bold">+30</p>
            </div>
          </div>
        </div>
      </div>

      <FooterBar onNavigate={onNavigate} />
    </div>
  );
};

export default CoinGrabPage;

