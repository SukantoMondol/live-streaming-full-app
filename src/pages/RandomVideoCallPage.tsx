import React from 'react';
import { motion } from 'framer-motion';
import FooterBar from '../components/FooterBar';

interface RandomVideoCallPageProps {
  onNavigate?: (screen: string) => void;
  onBack?: () => void;
}

const RandomVideoCallPage: React.FC<RandomVideoCallPageProps> = ({ onNavigate, onBack: _onBack }) => {
  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: '#2C2C2C'
      }}
    >

      {/* Page Title */}
      <div className="pt-12 pb-8">
        <h1 className="text-white text-2xl font-bold text-center">Random Video Call</h1>
      </div>

      {/* Background Star Graphic */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className="w-80 h-80 opacity-10"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
            borderRadius: '50%'
          }}
        />
      </div>

      {/* Profile Picture Cluster */}
      <div className="flex-1 flex items-center justify-center relative">
        {/* Central Profile */}
        <div className="relative z-10">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-400 relative">
            <img 
              src="/user.jpg" 
              alt="Central user" 
              className="w-full h-full object-cover"
            />
            {/* Concentric rings around central profile */}
            <div className="absolute inset-0 rounded-full border-2 border-gray-500 scale-110"></div>
            <div className="absolute inset-0 rounded-full border border-gray-600 scale-125"></div>
            <div className="absolute inset-0 rounded-full border border-gray-700 scale-140"></div>
          </div>
        </div>

        {/* Surrounding Profiles */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Profile positions in radial pattern */}
          {[
            { angle: 0, distance: 120 },    // Top
            { angle: 60, distance: 120 },   // Top-right
            { angle: 120, distance: 120 },  // Bottom-right
            { angle: 180, distance: 120 },  // Bottom
            { angle: 240, distance: 120 },  // Bottom-left
            { angle: 300, distance: 120 },  // Top-left
          ].map((pos, index) => {
            const x = Math.cos(pos.angle * Math.PI / 180) * pos.distance;
            const y = Math.sin(pos.angle * Math.PI / 180) * pos.distance;
            
            return (
              <motion.div
                key={index}
                className="absolute"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  transform: 'translate(-50%, -50%)'
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-400">
                  <img 
                    src={`/img${(index % 4) + 1}.png`} 
                    alt={`User ${index + 1}`} 
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Cost Indicator */}
      <div className="flex items-center justify-center mb-6">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-blue-400 rounded-sm"></div>
          <span className="text-green-400 text-lg font-semibold">800/min</span>
        </div>
      </div>

      {/* Call Button */}
      <div className="flex justify-center mb-8">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(90deg, #FFD700 0%, #90EE90 100%)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
          }}
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <path 
              d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" 
              stroke="black" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </motion.button>
      </div>

      {/* Footer Navigation */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 z-50">
        <FooterBar onNavigate={onNavigate} />
      </div>
    </div>
  );
};

export default RandomVideoCallPage;
