import React, { useState } from 'react'
import { motion } from 'framer-motion'

interface RichLevelPageProps {
  onNavigate?: (screen: string) => void
  onBack?: () => void
}

const RichLevelPage: React.FC<RichLevelPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('Rich level')

  const levels = [
    { level: 1, badge: '01', gradient: 'from-blue-500 to-purple-500', badgeColor: 'bg-blue-500' },
    { level: 6, badge: '06', gradient: 'from-pink-500 to-green-500', badgeColor: 'bg-pink-500' },
    { level: 11, badge: '11', gradient: 'from-green-500 to-yellow-500', badgeColor: 'bg-green-500' },
    { level: 21, badge: '21', gradient: 'from-purple-500 to-yellow-500', badgeColor: 'bg-yellow-500' },
    { level: 31, badge: '31', gradient: 'from-pink-500 to-red-500', badgeColor: 'bg-red-500' },
    { level: 41, badge: '41', gradient: 'from-blue-500 to-yellow-500', badgeColor: 'bg-blue-500' },
    { level: 51, badge: '51', gradient: 'from-pink-500 to-blue-500', badgeColor: 'bg-blue-500' },
    { level: 61, badge: '61', gradient: 'from-yellow-500 to-red-500', badgeColor: 'bg-red-500' },
    { level: 71, badge: '71', gradient: 'from-purple-500 to-red-500', badgeColor: 'bg-red-500' },
    { level: 81, badge: '81', gradient: 'from-blue-500 to-green-500', badgeColor: 'bg-blue-500' },
  ]

  return (
    <div
      className="w-full min-h-screen flex flex-col relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #1E3A8A 0%, #3730A3 100%)'
      }}
    >
      {/* Header */}
      <div className="relative z-40 pt-12 pb-6 px-6 flex items-center justify-between">
        <button 
          onClick={() => onNavigate?.('profile')}
          className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setActiveTab('Rich level')}
            className={`text-lg font-bold transition-all ${
              activeTab === 'Rich level' ? 'text-white' : 'text-white/60'
            }`}
          >
            Rich level
            {activeTab === 'Rich level' && (
              <div className="w-full h-0.5 bg-white mt-1"></div>
            )}
          </button>
          <button
            onClick={() => onNavigate?.('host-level')}
            className={`text-sm transition-all ${
              activeTab === 'Wealth level' ? 'text-white' : 'text-white/60'
            }`}
          >
            Wealth level
          </button>
        </div>
        <div className="w-8 h-8"></div>
      </div>

      {/* User Level Card */}
      <div className="px-6 mb-6">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="relative rounded-2xl p-6 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #D97706 0%, #F59E0B 100%)'
          }}
        >
          {/* Decorative waves */}
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,20 Q25,10 50,20 T100,20 L100,100 L0,100 Z" fill="#FBBF24" opacity="0.3"/>
              <path d="M0,40 Q25,30 50,40 T100,40 L100,100 L0,100 Z" fill="#F59E0B" opacity="0.2"/>
            </svg>
          </div>

          <div className="relative z-10">
            {/* Level and Name */}
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl font-bold text-white">LV.1</div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-purple-600 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <div className="text-center">
                  <p className="text-white text-lg font-semibold">Wamiqa Jain</p>
                </div>
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">1</span>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="w-full h-2 bg-white/30 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-yellow-400 to-yellow-300 rounded-full relative"
                  style={{ width: '75%' }}
                >
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2 w-8 h-4 bg-white rounded-full flex items-center justify-center">
                    <span className="text-black text-xs font-bold">75%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Experience Details */}
            <div className="flex justify-between items-center">
              <span className="text-white text-sm">Current Exp</span>
              <span className="text-white text-sm">The distance to upgrade : 1/3000</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Information Cards */}
      <div className="px-6 mb-6 space-y-4">
        {/* What are Rich levels? */}
        <div className="bg-white rounded-xl p-4">
          <h3 className="text-black font-bold text-sm mb-2">What are Rich levels?</h3>
          <p className="text-black text-xs leading-relaxed">
            User level: According to the number of gifts send & get Exp, 1 Diamond = 1 Experience Value.
          </p>
        </div>

        {/* How to improve your wealth level? */}
        <div className="bg-white rounded-xl p-4">
          <h3 className="text-black font-bold text-sm mb-2">How to improve your wealth level?</h3>
          <p className="text-black text-xs leading-relaxed">
            Rich level is determined by experience values, lucky gifts 10 diamonds = 1 experience value; luxury gifts 1 diamond = 1 experience value.
          </p>
        </div>
      </div>

      {/* Level Grid */}
      <div className="flex-1 px-6 pb-20">
        <div className="grid grid-cols-5 gap-3">
          {levels.map((levelData, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={`rounded-xl p-3 flex flex-col items-center relative overflow-hidden bg-gradient-to-br ${levelData.gradient}`}
            >
              {/* Badge */}
              <div className={`w-8 h-8 ${levelData.badgeColor} rounded-full flex items-center justify-center mb-2 relative z-10`}>
                <span className="text-white text-xs font-bold">{levelData.badge}</span>
              </div>
              
              {/* Level */}
              <span className="text-white text-sm font-semibold relative z-10">
                Lv. {levelData.level}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default RichLevelPage
