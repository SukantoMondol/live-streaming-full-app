import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface InviteFriendsPageProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const InviteFriendsPage: React.FC<InviteFriendsPageProps> = ({ onNavigate, onBack }) => {
  const [showRules, setShowRules] = useState(false);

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
          <h1 className="text-black text-lg font-bold">Invite Friends</h1>
          
          {/* Empty space */}
          <div className="w-8 h-8" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-6 py-6 pb-32 overflow-y-auto relative">
        {/* Avatars Section with decorative elements */}
        <div className="relative mb-6 h-64 overflow-visible">
          {/* Floating decorative elements */}
          {/* Blue Diamonds */}
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-8 right-16 text-3xl"
            style={{ color: '#4A90E2' }}
          >
            💎
          </motion.div>
          <motion.div
            animate={{ 
              y: [0, -8, 0],
              rotate: [0, -5, 0]
            }}
            transition={{ 
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.3
            }}
            className="absolute top-20 left-12 text-2xl"
            style={{ color: '#9370DB' }}
          >
            💎
          </motion.div>
          <motion.div
            animate={{ 
              y: [0, -12, 0],
              rotate: [0, 8, 0]
            }}
            transition={{ 
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.6
            }}
            className="absolute top-14 left-24 text-3xl"
            style={{ color: '#6A5ACD' }}
          >
            💎
          </motion.div>
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, -8, 0]
            }}
            transition={{ 
              duration: 2.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.9
            }}
            className="absolute top-6 right-32 text-2xl"
            style={{ color: '#4169E1' }}
          >
            💎
          </motion.div>

          {/* Dollar Bills */}
          <motion.div
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 10, 0]
            }}
            transition={{ 
              duration: 2.4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-4 right-24 text-3xl"
            style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}
          >
            💵
          </motion.div>
          <motion.div
            animate={{ 
              y: [0, -12, 0],
              rotate: [0, -10, 0]
            }}
            transition={{ 
              duration: 2.6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.4
            }}
            className="absolute top-10 right-8 text-2xl"
            style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}
          >
            💵
          </motion.div>
          <motion.div
            animate={{ 
              y: [0, -18, 0],
              rotate: [0, 12, 0]
            }}
            transition={{ 
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.7
            }}
            className="absolute top-16 right-32 text-3xl"
            style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}
          >
            💵
          </motion.div>
          <motion.div
            animate={{ 
              y: [0, -14, 0],
              rotate: [0, -12, 0]
            }}
            transition={{ 
              duration: 2.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.0
            }}
            className="absolute top-6 left-8 text-2xl"
            style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}
          >
            💵
          </motion.div>

          {/* Colorful Geometric Shapes */}
          <motion.div
            animate={{ 
              y: [0, -8, 0],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-12 right-28 w-3 h-3 bg-yellow-400 transform rotate-45 rounded-sm"
            style={{ boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}
          />
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, -180, -360]
            }}
            transition={{ 
              duration: 2.8,
              repeat: Infinity,
              ease: "linear",
              delay: 0.5
            }}
            className="absolute top-16 left-16 w-2 h-2 bg-pink-400 transform rotate-45 rounded-sm"
            style={{ boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}
          />
          <motion.div
            animate={{ 
              y: [0, -12, 0],
              rotate: [0, 180, 360]
            }}
            transition={{ 
              duration: 3.2,
              repeat: Infinity,
              ease: "linear",
              delay: 1.0
            }}
            className="absolute top-20 right-12 w-2 h-2 bg-blue-400 transform rotate-45 rounded-sm"
            style={{ boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}
          />
          <motion.div
            animate={{ 
              y: [0, -9, 0],
              rotate: [0, -180, -360]
            }}
            transition={{ 
              duration: 2.9,
              repeat: Infinity,
              ease: "linear",
              delay: 0.7
            }}
            className="absolute top-24 left-28 w-3 h-3 bg-yellow-300 transform rotate-45 rounded-sm"
            style={{ boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}
          />

          {/* Swirling Lines */}
          <motion.svg
            className="absolute top-10 right-20 w-16 h-16"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <path
              d="M8 8 Q16 4, 24 8 Q16 12, 8 8"
              stroke="#87CEEB"
              strokeWidth="2"
              fill="none"
              opacity="0.6"
            />
          </motion.svg>
          <motion.svg
            className="absolute top-18 left-20 w-12 h-12"
            animate={{ rotate: -360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          >
            <path
              d="M6 6 Q12 3, 18 6 Q12 9, 6 6"
              stroke="#FFB6C1"
              strokeWidth="2"
              fill="none"
              opacity="0.6"
            />
          </motion.svg>

          {/* Avatars Image */}
          <div className="flex justify-center items-center pt-8 pb-4 relative z-10">
            <motion.img 
              src="/invest.png" 
              alt="Friends avatars" 
              className="w-auto h-48 object-contain"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Stats Card */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex-1 text-center">
              <p className="text-gray-600 text-sm mb-2">Register Invite</p>
              <p className="text-black text-2xl font-bold">0</p>
            </div>
            <div className="flex-1 text-center">
              <p className="text-gray-600 text-sm mb-2">My Reward</p>
              <p className="text-black text-2xl font-bold">0</p>
            </div>
            <div className="ml-4 flex flex-col gap-2">
              <button
                onClick={() => setShowRules(true)}
                className="px-4 py-2 rounded-xl text-white font-semibold text-sm"
                style={{
                  background: 'linear-gradient(90deg, #4A90E2 0%, #5B9BD5 100%)',
                  boxShadow: '0 2px 8px rgba(74, 144, 226, 0.3)'
                }}
              >
                Rules
              </button>
              <button
                className="px-4 py-2 rounded-xl text-white font-semibold text-sm"
                style={{
                  background: 'linear-gradient(90deg, #FF6B9D 0%, #E8D5FF 100%)',
                  boxShadow: '0 2px 8px rgba(255, 107, 157, 0.3)'
                }}
              >
                Claim
              </button>
            </div>
          </div>
        </div>

        {/* My Invitations Card */}
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-black text-lg font-bold text-center mb-4">My Invitations</h3>
          <p className="text-gray-400 text-center text-sm">You haven't invited anyone yet</p>
        </div>
      </div>

      {/* Bottom Invite Button */}
      <div className="fixed bottom-0 left-0 right-0 w-full px-6 py-4" style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}>
        <motion.button
          onClick={() => onNavigate?.('invite-host')}
          className="w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg"
          style={{
            background: 'linear-gradient(90deg, #A8F5A8 0%, #90EE90 100%)',
            boxShadow: '0 4px 12px rgba(168, 245, 168, 0.4)'
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Invite
        </motion.button>
      </div>

      {/* Rules Overlay */}
      {showRules && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6"
          onClick={() => setShowRules(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-black text-xl font-bold">Rules</h2>
              <button
                onClick={() => setShowRules(false)}
                className="text-gray-500 hover:text-black transition-colors"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="text-purple-500 font-bold text-lg">1.</span>
                <p className="text-gray-700 text-sm leading-relaxed">Send invitation to your Friend</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-purple-500 font-bold text-lg">2.</span>
                <p className="text-gray-700 text-sm leading-relaxed">Download Application from your reference and create account</p>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-purple-500 font-bold text-lg">3.</span>
                <p className="text-gray-700 text-sm leading-relaxed">On first 5 recharge Diamond you got up-to 5% of diamond which they recharge</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default InviteFriendsPage;
